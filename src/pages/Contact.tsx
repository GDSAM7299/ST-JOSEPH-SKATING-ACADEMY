import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { PageHero, Reveal, SectionHeading, SubmitButton } from '../components/ui';
import { IMAGES } from '../data/images';
import { PROGRAMMES, type Programme } from '../data/content';
import { SITE } from '../data/site';
import { submitEnquiry, type EnquiryReceipt } from '../lib/enquiries';

type FormState = {
  parentName: string;
  studentName: string;
  age: string;
  phone: string;
  email: string;
  programme: string;
  message: string;
  website: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = {
  parentName: '',
  studentName: '',
  age: '',
  phone: '',
  email: '',
  programme: '',
  message: '',
  website: '',
};

function validate(f: FormState): Errors {
  const errors: Errors = {};
  if (!f.parentName.trim()) errors.parentName = 'Please enter your name.';
  if (!f.studentName.trim()) errors.studentName = "Please enter the student's name.";
  if (!f.age.trim()) {
    errors.age = 'Please enter the age.';
  } else {
    const n = Number(f.age);
    if (!Number.isInteger(n) || n < 3 || n > 25) errors.age = 'Age must be between 3 and 25.';
  }
  if (!f.phone.trim()) {
    errors.phone = 'Please enter a phone number.';
  } else if (!/^[+\d][\d\s-]{7,14}$/.test(f.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!f.email.trim()) {
    errors.email = 'Please enter an email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!f.programme) errors.programme = 'Please choose a programme.';
  return errors;
}

function Field({
  label,
  error,
  children,
  required = true,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-700">
        {label}
        {required && <span className="ml-1 text-accent-600">*</span>}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs font-semibold text-red-600">{error}</span>}
    </label>
  );
}

const inputCls =
  'w-full rounded-lg border border-navy-200 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-400 transition-colors focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/20';

function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [receipt, setReceipt] = useState<EnquiryReceipt | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    studentName: string;
    programme: string;
    email: string;
  } | null>(null);

  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (form.website.trim()) {
      setStatus('sent');
      return;
    }

    setStatus('submitting');

    const matchedProgramme = PROGRAMMES.find((p) => p.name === form.programme);
    const programmeId = matchedProgramme ? matchedProgramme.id : 'undecided';
    const snapshot = {
      studentName: form.studentName.trim(),
      programme: form.programme,
      email: form.email.trim(),
    };

    const result = await submitEnquiry({
      programmeId,
      programmeName: form.programme,
      parentName: form.parentName.trim(),
      studentName: snapshot.studentName,
      age: Number(form.age),
      phone: form.phone.trim(),
      email: snapshot.email,
      message: form.message.trim(),
    });

    setSubmittedInfo(snapshot);
    setReceipt(result);
    setStatus('sent');
    setForm(EMPTY);
  };

  if (status === 'sent') {
    const refLabel = receipt?.referenceCode ? ` (Ref: ${receipt.referenceCode})` : '';
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 p-10 text-center">
        <CheckCircle2 className="h-14 w-14 text-emerald-600" />
        <h3 className="mt-5 font-display text-2xl font-semibold uppercase tracking-wide text-navy-900">
          Enquiry Sent Successfully
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-navy-600">
          Thank you for reaching out to {SITE.name}. Your enquiry
          {submittedInfo ? ` for ${submittedInfo.studentName}` : ''} has been submitted
          {receipt?.referenceCode ? ` with Reference ID ${receipt.referenceCode}` : ''}.
          {receipt?.userEmailSent && submittedInfo
            ? ` An acknowledgement email has been sent to ${submittedInfo.email}.`
            : ' Our team will get back to you shortly, or you can message us directly on WhatsApp.'}
        </p>
        {receipt && receipt.warnings.length > 0 && (
          <div className="mt-4 w-full max-w-md rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-left text-xs text-amber-900">
            {receipt.warnings.map((w) => (
              <p key={w}>{w}</p>
            ))}
          </div>
        )}
        <a
          href={`${SITE.whatsappHref}?text=${encodeURIComponent(
            `Hello ${SITE.shortName}, I would like to enquire about: ${submittedInfo?.programme || 'a programme'}. Student name: ${submittedInfo?.studentName || '-'}${refLabel}.`
          )}`}
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-emerald-700"
        >
          <MessageCircle className="h-4 w-4" />
          Send via WhatsApp
        </a>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setReceipt(null);
            setSubmittedInfo(null);
            setErrors({});
          }}
          className="mt-4 text-xs font-bold uppercase tracking-wider text-navy-500 underline underline-offset-4 transition-colors hover:text-navy-800"
        >
          Fill another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={set('website')}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Parent / Guardian Name" error={errors.parentName}>
          <input
            type="text"
            value={form.parentName}
            onChange={set('parentName')}
            placeholder="e.g. Rajesh Kumar"
            className={inputCls}
          />
        </Field>
        <Field label="Student Name" error={errors.studentName}>
          <input
            type="text"
            value={form.studentName}
            onChange={set('studentName')}
            placeholder="e.g. Aarav Kumar"
            className={inputCls}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Student Age" error={errors.age}>
          <input
            type="number"
            min={3}
            max={25}
            value={form.age}
            onChange={set('age')}
            placeholder="e.g. 9"
            className={inputCls}
          />
        </Field>
        <Field label="Phone Number" error={errors.phone}>
          <input
            type="tel"
            value={form.phone}
            onChange={set('phone')}
            placeholder="e.g. +91 97908 27923"
            className={inputCls}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email Address" error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={set('email')}
            placeholder="e.g. you@example.com"
            className={inputCls}
          />
        </Field>
        <Field label="Programme of Interest" error={errors.programme}>
          <span className="relative block">
            <select
              value={form.programme}
              onChange={set('programme')}
              className={`${inputCls} appearance-none pr-10 ${
                form.programme ? '' : 'text-navy-400'
              }`}
            >
              <option value="" disabled>
                Select a programme…
              </option>
              {PROGRAMMES.map((p: Programme) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
              <option value="Not sure yet">Not sure yet — need advice</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
          </span>
        </Field>
      </div>

      <Field label="Your Message" required={false}>
        <textarea
          value={form.message}
          onChange={set('message')}
          rows={4}
          placeholder="Anything you'd like us to know — previous experience, preferred batch timings, questions…"
          className={`${inputCls} resize-none`}
        />
      </Field>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <SubmitButton disabled={status === 'submitting'}>
          <Send className="h-4 w-4" />
          {status === 'submitting' ? 'Sending…' : 'Submit Enquiry'}
        </SubmitButton>
        <p className="text-xs text-navy-500">
          We aim to respond within one working day.
        </p>
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <PageHero
        image={IMAGES.heroContact}
        eyebrow="Contact Us"
        title="Let's Get Your Child Started"
        description="Questions about batches, timings or fees? Send an enquiry, message us on WhatsApp, or simply drop by during training hours."
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Enquiry Form"
              title="Send Us an Enquiry"
              description="Fill in the details below and our team will get back to you with batch availability and a free trial invitation."
            />
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:gap-14">
            {/* Form */}
            <Reveal className="lg:col-span-3">
              <div className="rounded-2xl border border-navy-100 bg-navy-50/60 p-7 sm:p-10">
                <ContactForm />
              </div>
            </Reveal>

            {/* Info panel */}
            <Reveal delay={120} className="lg:col-span-2">
              <div className="space-y-6">
                <div className="rounded-2xl bg-navy-950 p-8">
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-white">
                    Contact Details
                  </h3>
                  <ul className="mt-6 space-y-5 text-sm">
                    <li className="flex gap-4">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" />
                      <div>
                        <p className="font-semibold text-white">Phone</p>
                        <a
                          href={`tel:${SITE.phoneHref}`}
                          className="text-navy-100/75 transition-colors hover:text-accent-400"
                        >
                          {SITE.phoneDisplay}
                        </a>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" />
                      <div>
                        <p className="font-semibold text-white">Email</p>
                        <a
                          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${SITE.email}`}
                             target="_blank"
                                rel="noopener noreferrer"
                          className="break-all text-navy-100/75 transition-colors hover:text-accent-400"
                        >
                          {SITE.emailDisplay}
                        </a>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" />
                      <div>
                        <p className="font-semibold text-white">Academy Location</p>
                        <a
                          href={SITE.addressHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-navy-100/75 transition-colors hover:text-accent-400"
                        >
                          {SITE.addressLines.map((line) => (
                            <p key={line} className="transition-colors">
                              {line}
                            </p>
                          ))}
                        </a>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" />
                      <div>
                        <p className="font-semibold text-white">Training Hours</p>
                        {SITE.hours.map((h) => (
                          <p key={h.days} className="text-navy-100/75">
                            {h.days}: {h.time}
                          </p>
                        ))}
                      </div>
                    </li>
                  </ul>

                  <a
                    href={`${SITE.whatsappHref}?text=${encodeURIComponent(
                       "Hi! I'm interested in joining St Joseph Sports Academy. Could you please share the details regarding your classes, timings, fees and available programmes? Thank you!"
                      )}`}
                     target="_blank"
                      rel="noreferrer"
                      className="mt-8 flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-emerald-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-700"
                        >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp
                  </a>

                  <div className="mt-6 flex justify-center gap-3">
                    {[
                      { href: SITE.socials.instagram, Icon: Instagram, label: 'Instagram' },
                      { href: SITE.socials.facebook, Icon: Facebook, label: 'Facebook' },
                      { href: SITE.socials.youtube, Icon: Youtube, label: 'YouTube' },
                    ].map(({ href, Icon, label }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-navy-100/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-500 hover:bg-accent-500 hover:text-white"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Location card */}
                <div className="rounded-2xl border border-navy-100 p-8">
                  <h3 className="flex items-center gap-2 font-display text-lg font-semibold uppercase tracking-wide text-navy-900">
                    <MapPin className="h-5 w-5 text-accent-600" />
                    Finding Us
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-600">
                    We are located on Academy Road beside the St Joseph Campus. Parking is
                    available at the main gate, and the skating track is visible from the
                    entrance — walk in and ask at the front desk.
                  </p>
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-accent-600 transition-colors hover:text-accent-700"
                  >
                    Open in Google Maps
                    <Send className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
