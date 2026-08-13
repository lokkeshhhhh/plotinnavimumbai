'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormField } from './FormField';
import { submitEnquiry } from '@/actions/submit-enquiry';
import { MessageCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { track } from '@/lib/analytics';

const tourFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name')
    .max(60, 'Name cannot exceed 60 characters'),
  phone: z
    .string()
    .trim()
    .min(10, 'Enter a 10-digit mobile number')
    .refine((val) => {
      const clean = val.replace(/[\s-]/g, '');
      return /^[6-9]\d{9}$/.test(clean) || /^\+[1-9]\d{6,14}$/.test(clean);
    }, 'Enter a valid mobile number'),
  preferredContact: z.enum(['whatsapp', 'call', 'video-call', 'in-person']),
  lookingFor: z.string().min(1, 'Please select your requirement'),
  preferredLocation: z.string().min(1, 'Please select a preferred node'),
  message: z.string().max(800, 'Notes cannot exceed 800 characters').optional(),
  website: z.string().optional(),
});

type FormData = z.infer<typeof tourFormSchema>;

export function TourRequestForm({ className }: { className?: string }) {
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [whatsappUrl, setWhatsappUrl] = React.useState<string | null>(null);
  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(tourFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      preferredContact: 'whatsapp',
      lookingFor: 'Residential plot',
      preferredLocation: 'Ulwe',
      message: '',
      website: '',
    },
    mode: 'onBlur',
  });

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    const result = await submitEnquiry({
      ...data,
      formType: 'tour',
    });

    if (result.ok) {
      setIsSubmitted(true);
      if (result.whatsappUrl) {
        setWhatsappUrl(result.whatsappUrl);
      }
      track('tour_request_submitted', { location: data.preferredLocation });
    } else {
      setServerError(result.message || 'Unable to arrange tour. Please message us directly on WhatsApp.');
    }
  };

  if (isSubmitted) {
    return (
      <div className={`p-8 bg-panel rounded-[var(--radius-lg)] border border-line flex flex-col items-center text-center ${className || ''}`}>
        <div className="w-12 h-12 rounded-full bg-canopy/10 text-canopy flex items-center justify-center mb-4">
          <CheckCircle2 className="w-6 h-6 text-canopy" />
        </div>
        <h3 className="font-display text-2xl font-medium text-ink mb-2">
          Tour Request Received
        </h3>
        <p className="text-muted text-[0.9375rem] max-w-md mb-6 leading-relaxed">
          We look forward to hosting you and your family. We will get in touch to confirm the convenient date and timings.
        </p>

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('whatsapp_click', { source: 'tour_success_prompt' })}
            className="inline-flex items-center justify-center gap-2 bg-canopy hover:bg-moss text-white px-6 py-3 rounded-[var(--radius)] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout"
          >
            <MessageCircle className="w-4 h-4" />
            Confirm immediately on WhatsApp
          </a>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`space-y-5 bg-white p-6 sm:p-8 rounded-[var(--radius-lg)] border border-line ${className || ''}`}
      noValidate
    >
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        {...register('website')}
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Full Name" required error={errors.name?.message} htmlFor="tour-name">
          <input
            id="tour-name"
            type="text"
            placeholder="Your name"
            {...register('name')}
            className="w-full px-3.5 py-2.5 rounded-[var(--radius-sm)] border border-line bg-paper text-ink text-sm placeholder:text-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout transition-all"
          />
        </FormField>

        <FormField
          label="WhatsApp Mobile Number"
          required
          hint="10 digits"
          error={errors.phone?.message}
          htmlFor="tour-phone"
        >
          <input
            id="tour-phone"
            type="tel"
            placeholder="e.g. 9876543210"
            {...register('phone')}
            className="w-full px-3.5 py-2.5 rounded-[var(--radius-sm)] border border-line bg-paper text-ink text-sm placeholder:text-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout transition-all"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Preferred Contact" required error={errors.preferredContact?.message} htmlFor="tour-contact">
          <select
            id="tour-contact"
            {...register('preferredContact')}
            className="w-full px-3.5 py-2.5 rounded-[var(--radius-sm)] border border-line bg-paper text-ink text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout transition-all"
          >
            <option value="whatsapp">WhatsApp Message</option>
            <option value="call">Phone Call</option>
            <option value="video-call">Video Call</option>
            <option value="in-person">Meet in Person</option>
          </select>
        </FormField>

        <FormField label="Area of Interest" required error={errors.preferredLocation?.message} htmlFor="tour-location">
          <select
            id="tour-location"
            {...register('preferredLocation')}
            className="w-full px-3.5 py-2.5 rounded-[var(--radius-sm)] border border-line bg-paper text-ink text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout transition-all"
          >
            <option value="Ulwe">Ulwe (Near Coastal Road & Airport)</option>
            <option value="Kharghar">Kharghar (Sector 35 / Hills / Metro)</option>
            <option value="Panvel">Panvel / New Panvel</option>
            <option value="Taloja">Taloja (Phase 1 & 2)</option>
            <option value="Dronagiri">Dronagiri (Near Port & Atal Setu)</option>
            <option value="Multiple nodes">Multiple nodes (open to guidance)</option>
          </select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Looking For" required error={errors.lookingFor?.message} htmlFor="tour-looking">
          <select
            id="tour-looking"
            {...register('lookingFor')}
            className="w-full px-3.5 py-2.5 rounded-[var(--radius-sm)] border border-line bg-paper text-ink text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout transition-all"
          >
            <option value="Residential plot">Residential plot</option>
            <option value="Commercial plot">Commercial plot</option>
            <option value="Investment plot">Investment plot</option>
            <option value="Exploring possibilities">Exploring possibilities</option>
          </select>
        </FormField>

        <FormField label="Preferred Day or Time Window" hint="Optional" error={errors.message?.message} htmlFor="tour-notes">
          <input
            id="tour-notes"
            type="text"
            placeholder="e.g. Saturday morning, or coming Sunday"
            {...register('message')}
            className="w-full px-3.5 py-2.5 rounded-[var(--radius-sm)] border border-line bg-paper text-ink text-sm placeholder:text-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout transition-all"
          />
        </FormField>
      </div>

      {serverError && (
        <div className="p-3 bg-amber/10 border border-amber/30 rounded-[var(--radius-sm)] text-xs text-amber">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-12 bg-canopy hover:bg-moss text-white rounded-[var(--radius)] font-medium text-[0.9375rem] transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Submitting tour request...</span>
          </>
        ) : (
          <span>Arrange Family Property Tour</span>
        )}
      </button>

      <p className="text-[0.8125rem] text-muted text-center leading-normal">
        Zero obligation. Zero cost. We will never rush you or ask for commitments during the visit.
      </p>
    </form>
  );
}
