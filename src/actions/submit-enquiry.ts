'use server';

import { z } from 'zod';
import { headers } from 'next/headers';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { site } from '@/content/site';

// In-memory rate limiting store: IP -> timestamps[]
const rateLimitMap = new Map<string, number[]>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000; // 10 minutes
  const limit = 5;

  const timestamps = rateLimitMap.get(ip) || [];
  const validTimestamps = timestamps.filter((time) => now - time < windowMs);

  if (validTimestamps.length >= limit) {
    return false;
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);
  return true;
}

const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters)')
    .max(60, 'Name cannot exceed 60 characters'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number')
    .refine((val) => {
      const clean = val.replace(/[\s-]/g, '');
      // Accepts 10 digit Indian numbers starting with 6-9, 0-prefix, 91-prefix, or international + prefix
      return /^[6-9]\d{9}$/.test(clean) || /^0[6-9]\d{9}$/.test(clean) || /^91[6-9]\d{9}$/.test(clean) || /^\+[1-9]\d{6,14}$/.test(clean);
    }, 'Enter a valid 10-digit mobile number or international number with country code'),
  preferredContact: z.enum(['whatsapp', 'call', 'video-call', 'in-person'], {
    error: 'Please select a preferred contact method',
  }),
  lookingFor: z.string().optional(),
  preferredLocation: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().max(800, 'Message cannot exceed 800 characters').optional(),
  formType: z.enum(['consultation', 'tour', 'property-enquiry', 'contact', 'site-visit']).default('contact'),
  propertySlug: z.string().optional(),
  propertyName: z.string().optional(),
  preferredProject: z.string().optional(),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  website: z.string().optional(), // Honeypot field
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export type EnquiryResult = {
  ok: boolean;
  message?: string;
  whatsappUrl?: string;
  errors?: Record<string, string>;
};

export async function submitEnquiry(rawData: unknown): Promise<EnquiryResult> {
  try {
    // 1. Zod Validation
    const validation = enquirySchema.safeParse(rawData);
    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.issues.forEach((err) => {
        const path = err.path.join('.');
        if (!fieldErrors[path]) {
          fieldErrors[path] = err.message;
        }
      });
      return { ok: false, errors: fieldErrors };
    }

    const data = validation.data;

    // Build default WhatsApp redirection URL
    let waText = `Hi PlotInNaviMumbai.com, my name is ${data.name}. `;
    if (data.formType === 'site-visit' || data.formType === 'tour') {
      waText += `I'd like to book a Site Visit.`;
      if (data.preferredProject) {
        waText += ` Project: ${data.preferredProject}.`;
      }
      if (data.preferredDate) {
        waText += ` Date: ${data.preferredDate}.`;
      }
      if (data.preferredTime) {
        waText += ` Time: ${data.preferredTime}.`;
      }
    } else if (data.formType === 'property-enquiry' && data.propertyName) {
      waText += `I'm interested in ${data.propertyName}. Could you share more details?`;
    } else if (data.formType === 'consultation') {
      waText += `I'd like to book a free property consultation.`;
    } else {
      waText += `I have an enquiry regarding land in Navi Mumbai.`;
    }

    const whatsappUrl = buildWhatsAppUrl({
      message: waText,
      number: site.whatsapp,
    });

    // 2. Honeypot check: If bot filled the hidden website input, return fake success
    if (data.website && data.website.trim().length > 0) {
      return { ok: true, whatsappUrl };
    }

    // 3. IP Rate Limiting
    let clientIp = 'unknown';
    try {
      const headerList = await headers();
      clientIp =
        headerList.get('x-forwarded-for')?.split(',')[0]?.trim() ||
        headerList.get('x-real-ip') ||
        'unknown';
    } catch {
      // Fail open if headers cannot be read
    }

    if (clientIp !== 'unknown' && !checkRateLimit(clientIp)) {
      return {
        ok: false,
        message: 'Too many submissions received. Please connect with us directly on WhatsApp.',
        whatsappUrl,
      };
    }

    // 4. Send via WhatsApp Cloud API (if configured)
    let metaSent = false;
    const token = process.env.WHATSAPP_ACCESS_TOKEN;
    const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const ownerNumber = process.env.WHATSAPP_OWNER_NUMBER;
    const templateName = process.env.WHATSAPP_TEMPLATE_NAME || 'new_website_enquiry';

    if (token && phoneId && ownerNumber) {
      try {
        const payload = {
          messaging_product: 'whatsapp',
          to: ownerNumber.replace(/\D/g, ''),
          type: 'template',
          template: {
            name: templateName,
            language: { code: 'en' },
            components: [
              {
                type: 'body',
                parameters: [
                  { type: 'text', text: data.name },
                  { type: 'text', text: data.phone },
                  { type: 'text', text: data.lookingFor || data.propertyName || data.formType },
                  { type: 'text', text: data.preferredContact },
                  { type: 'text', text: data.message || 'No additional message provided' },
                ],
              },
            ],
          },
        };

        const res = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (res.ok) {
          metaSent = true;
        } else {
          console.warn('[WhatsApp Cloud API] Notification failed:', await res.text());
        }
      } catch (err) {
        console.warn('[WhatsApp Cloud API] Request error:', err);
      }
    }

    // 5. Fallback: Send email notification via Resend (if configured and meta wasn't sent)
    if (!metaSent && process.env.RESEND_API_KEY && process.env.LEAD_NOTIFY_EMAIL) {
      try {
        const { Resend } = await import('resend');
        const resend = new Resend(process.env.RESEND_API_KEY);
        await resend.emails.send({
          from: 'PlotInNaviMumbai.com <noreply@plotinnavimumbai.com>',
          to: process.env.LEAD_NOTIFY_EMAIL,
          subject: `[New Enquiry] ${data.name} - ${data.formType.toUpperCase()}`,
          text: `
New Lead Received:
------------------
Name: ${data.name}
Phone: ${data.phone}
Preferred Contact: ${data.preferredContact}
Form Type: ${data.formType}
Preferred Project: ${data.preferredProject || 'N/A'}
Preferred Date: ${data.preferredDate || 'N/A'}
Preferred Time: ${data.preferredTime || 'N/A'}
Looking For: ${data.lookingFor || 'N/A'}
Preferred Location: ${data.preferredLocation || 'N/A'}
Property: ${data.propertyName || 'N/A'}
Budget: ${data.budget || 'N/A'}
Message: ${data.message || 'None'}
Timestamp: ${new Date().toISOString()}
          `.trim(),
        });
      } catch (err) {
        console.warn('[Resend Fallback] Email send error:', err);
      }
    }

    return {
      ok: true,
      whatsappUrl,
      message: 'Thank you. We have received your details and will get in touch with you shortly.',
    };
  } catch (err) {
    console.error('[Submit Enquiry Error]:', err);
    return {
      ok: false,
      message: 'An error occurred while sending your request. Please connect with us directly on WhatsApp.',
      whatsappUrl: buildWhatsAppUrl({
        message: 'Hi PlotInNaviMumbai.com, I would like to enquire about plots in Navi Mumbai.',
        number: site.whatsapp,
      }),
    };
  }
}
