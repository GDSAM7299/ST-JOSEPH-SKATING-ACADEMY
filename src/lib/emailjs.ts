import emailjs from '@emailjs/browser';
import { SITE } from '@/data/site';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? '';
const CLIENT_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_CLIENT_TEMPLATE_ID?.trim() ?? '';
const USER_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_USER_TEMPLATE_ID?.trim() ?? '';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? '';

export const emailJsConfig = {
  hasService: Boolean(SERVICE_ID),
  hasPublicKey: Boolean(PUBLIC_KEY),
  hasClientTemplate: Boolean(CLIENT_TEMPLATE_ID),
  hasUserTemplate: Boolean(USER_TEMPLATE_ID),
};

export const isEmailJsConfigured = Boolean(
  SERVICE_ID && PUBLIC_KEY && (CLIENT_TEMPLATE_ID || USER_TEMPLATE_ID)
);

export type EmailEnquiryPayload = {
  referenceCode: string;
  parentName: string;
  studentName: string;
  studentAge: number;
  phone: string;
  email: string;
  programmeName: string;
  message: string;
  submittedAt: string;
};

export type EmailDispatchResult = {
  clientSent: boolean;
  userSent: boolean;
  errors: string[];
};

export async function sendEnquiryEmails(
  payload: EmailEnquiryPayload
): Promise<EmailDispatchResult> {
  if (!SERVICE_ID || !PUBLIC_KEY) {
    return {
      clientSent: false,
      userSent: false,
      errors: ['EmailJS service ID or public key is not configured in .env.'],
    };
  }

  const academyHours = SITE.hours.map((h) => `${h.days}: ${h.time}`).join(' | ');
  const formattedTime = new Date(payload.submittedAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const clientPromise = CLIENT_TEMPLATE_ID
    ? emailjs.send(
        SERVICE_ID,
        CLIENT_TEMPLATE_ID,
        {
          reference_code: payload.referenceCode,
          parent_name: payload.parentName,
          student_name: payload.studentName,
          student_age: String(payload.studentAge),
          phone: payload.phone,
          email: payload.email,
          reply_to: payload.email,
          programme_name: payload.programmeName,
          message: payload.message.trim() || 'No additional message provided.',
          submitted_at: formattedTime,
          to_email: SITE.email,
          academy_name: SITE.name,
        },
        { publicKey: PUBLIC_KEY }
      )
    : Promise.reject(new Error('VITE_EMAILJS_CLIENT_TEMPLATE_ID is not set.'));

  const userPromise = USER_TEMPLATE_ID
    ? emailjs.send(
        SERVICE_ID,
        USER_TEMPLATE_ID,
        {
          to_email: payload.email,
          user_email: payload.email,
          email: payload.email,
          reply_to: SITE.email,
          to_name: payload.parentName,
          name: payload.parentName,
          parent_name: payload.parentName,
          student_name: payload.studentName,
          student_age: String(payload.studentAge),
          programme_name: payload.programmeName,
          reference_code: payload.referenceCode,
          submitted_at: formattedTime,
          academy_name: SITE.name,
          academy_phone: SITE.phoneDisplay,
          academy_email: SITE.email,
          academy_hours: academyHours,
          whatsapp_url: SITE.whatsappHref,
        },
        { publicKey: PUBLIC_KEY }
      )
    : Promise.reject(new Error('VITE_EMAILJS_USER_TEMPLATE_ID is not set.'));

  const [clientResult, userResult] = await Promise.allSettled([
    clientPromise,
    userPromise,
  ]);

  const errors: string[] = [];
  if (clientResult.status === 'rejected') {
    const msg = extractError(clientResult.reason);
    console.error('[EmailJS] Academy notification failed:', clientResult.reason);
    errors.push(`Academy notification email: ${msg}`);
  }
  if (userResult.status === 'rejected') {
    const msg = extractError(userResult.reason);
    console.error('[EmailJS] User acknowledgement failed:', userResult.reason);
    errors.push(`User acknowledgement email: ${msg}`);
  }

  return {
    clientSent: clientResult.status === 'fulfilled',
    userSent: userResult.status === 'fulfilled',
    errors,
  };
}

function extractError(err: unknown): string {
  if (err && typeof err === 'object' && 'text' in err && typeof err.text === 'string') {
    return err.text;
  }
  if (err instanceof Error) return err.message;
  return 'Failed to send email.';
}
