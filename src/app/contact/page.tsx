import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Reveal } from '@/components/shared/Reveal';
import { ConsultationForm } from '@/components/forms/ConsultationForm';
import { site } from '@/content/site';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { MessageCircle, Phone, Video, Users, MapPin, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us | PlotInNaviMumbai',
  description:
    'Reach out to our property advisors via WhatsApp, phone, video consultation, or in-person across Navi Mumbai.',
};

export default function ContactPage() {
  const hasWhatsApp = Boolean(site.whatsapp && site.whatsapp.trim().length > 0);
  const waUrl = hasWhatsApp
    ? buildWhatsAppUrl({
        message: 'Hi PlotInNaviMumbai, I would like to connect with an advisor regarding land and plots.',
        number: site.whatsapp,
      })
    : '#';

  const phoneUrl = site.phone ? `tel:${site.phone.replace(/\s+/g, '')}` : '#';

  const contactOptions = [
    {
      icon: MessageCircle,
      title: 'WhatsApp Message',
      desc: 'Fastest response. Share requirements or drop voice notes.',
      action: hasWhatsApp ? 'Message on WhatsApp' : 'WhatsApp unavailable',
      href: waUrl,
      external: true,
    },
    {
      icon: Phone,
      title: 'Direct Phone Call',
      desc: 'Speak directly with an advisor during working hours.',
      action: site.phone ? `Call ${site.phone}` : 'Call on request',
      href: phoneUrl,
      external: false,
    },
    {
      icon: Video,
      title: 'Video Consultation',
      desc: 'Screen-share maps, zoning plans, and plot documents.',
      action: 'Request video slot via form below',
      href: '#contact-form',
      external: false,
    },
    {
      icon: Users,
      title: 'In-Person Advisory',
      desc: 'Meet at our Navi Mumbai office or directly on site.',
      action: 'Schedule meeting via form below',
      href: '#contact-form',
      external: false,
    },
  ];

  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <Section tone="paper" className="pt-8 pb-14 border-b border-line">
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Contact' },
            ]}
          />
          <div className="max-w-3xl mt-6">
            <div className="mb-4">
              <Eyebrow>GET IN TOUCH</Eyebrow>
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium text-ink tracking-tight leading-[1.1] mb-6">
              Let&apos;s start with a conversation.
            </h1>
            <p className="font-sans text-lg text-ink/80 leading-relaxed max-w-[54ch]">
              Whether you are ready to visit plots this weekend or simply exploring possibilities for the future, we are happy to assist.
            </p>
          </div>
        </Container>
      </Section>

      {/* 4 Equal Contact Channels */}
      <Section tone="panel" className="py-16 border-b border-line">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactOptions.map((opt, idx) => {
              const Icon = opt.icon;
              return (
                <Reveal key={opt.title} delay={idx * 0.05}>
                  <div className="p-6 bg-white rounded-[var(--radius)] border border-line h-full flex flex-col justify-between hover:border-canopy transition-all">
                    <div>
                      <div className="w-10 h-10 rounded-full bg-panel text-canopy flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="font-display text-lg font-medium text-ink mb-1.5">
                        {opt.title}
                      </h2>
                      <p className="font-sans text-xs text-muted leading-relaxed mb-6">
                        {opt.desc}
                      </p>
                    </div>

                    <a
                      href={opt.href}
                      target={opt.external ? '_blank' : undefined}
                      rel={opt.external ? 'noopener noreferrer' : undefined}
                      className="font-sans text-xs font-medium text-canopy hover:text-moss underline underline-offset-4 transition-colors"
                    >
                      {opt.action} →
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Form and Office Location */}
      <Section tone="paper" id="contact-form" className="py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
            {/* Form Column */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="mb-6">
                  <h2 className="font-display text-2xl font-medium text-ink mb-2">
                    Send us your requirement
                  </h2>
                  <p className="font-sans text-sm text-muted">
                    We will reach out exclusively via your chosen contact mode.
                  </p>
                </div>
                <ConsultationForm />
              </Reveal>
            </div>

            {/* Office Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal delay={0.1}>
                <div className="p-6 sm:p-8 bg-panel rounded-[var(--radius-lg)] border border-line">
                  <h3 className="font-display text-xl font-medium text-ink mb-4">
                    Our Operating Presence
                  </h3>
                  <div className="space-y-4 text-sm font-sans text-ink/85 leading-relaxed">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-canopy shrink-0 mt-1" />
                      <div>
                        <p className="font-medium text-ink">Navi Mumbai Core Office</p>
                        <p className="text-muted text-xs mt-0.5">
                          {site.address.street !== 'TODO_CLIENT' ? site.address.street : 'Sector 19, Ulwe / Kharghar Nodes'}
                        </p>
                        <p className="text-muted text-xs">Navi Mumbai, Maharashtra, India</p>
                      </div>
                    </div>

                    {site.phone && (
                      <div className="flex items-center gap-3 pt-3 border-t border-line/60">
                        <Phone className="w-4 h-4 text-canopy shrink-0" />
                        <span className="text-muted text-xs">{site.phone}</span>
                      </div>
                    )}

                    <div className="flex items-center gap-3 pt-3 border-t border-line/60">
                      <Mail className="w-4 h-4 text-canopy shrink-0" />
                      <span className="text-muted text-xs">
                        {site.email !== 'TODO_CLIENT' ? site.email : 'advisory@plotinnavimumbai.com'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white rounded-[var(--radius)] border border-line mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
                    Operating Hours
                  </h4>
                  <p className="font-sans text-sm text-ink mb-1">Monday – Sunday: 9:00 AM – 7:00 PM IST</p>
                  <p className="font-sans text-xs text-muted">
                    Site visits and plot inspections arranged 7 days a week by appointment.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
