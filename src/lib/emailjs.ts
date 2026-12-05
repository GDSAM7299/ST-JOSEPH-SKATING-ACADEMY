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
  const academyAddress = SITE.addressLines.join(' ');
  const formattedTime = new Date(payload.submittedAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const messageText = payload.message.trim() || 'No additional message provided.';

  const sharedParams = {
    // snake_case keys
    reference_code: payload.referenceCode,
    reference: payload.referenceCode,
    reference_id: payload.referenceCode,
    ref_id: payload.referenceCode,
    parent_name: payload.parentName,
    from_name: payload.parentName,
    user_name: payload.parentName,
    to_name: payload.parentName,
    name: payload.parentName,
    student_name: payload.studentName,
    student_age: String(payload.studentAge),
    age: String(payload.studentAge),
    phone: payload.phone,
    phone_number: payload.phone,
    email: payload.email,
    user_email: payload.email,
    programme_name: payload.programmeName,
    programme: payload.programmeName,
    program: payload.programmeName,
    sport: payload.programmeName,
    title: payload.programmeName,
    message: messageText,
    submitted_at: formattedTime,
    time: formattedTime,
    academy_name: SITE.name,
    academy_phone: SITE.phoneDisplay,
    academy_email: SITE.email,
    academy_hours: academyHours,
    academy_address: academyAddress,
    whatsapp_url: SITE.whatsappHref,

    // camelCase keys (matches {{parentName}}, {{referenceCode}}, {{studentName}}, {{programmeName}}, etc.)
    referenceCode: payload.referenceCode,
    referenceId: payload.referenceCode,
    parentName: payload.parentName,
    fromName: payload.parentName,
    userName: payload.parentName,
    toName: payload.parentName,
    studentName: payload.studentName,
    studentAge: String(payload.studentAge),
    phoneNumber: payload.phone,
    userEmail: payload.email,
    programmeName: payload.programmeName,
    submittedAt: formattedTime,
    academyName: SITE.name,
    academyPhone: SITE.phoneDisplay,
    academyEmail: SITE.email,
    academyHours: academyHours,
    academyAddress: academyAddress,
    whatsappUrl: SITE.whatsappHref,
  };

  const clientPromise = CLIENT_TEMPLATE_ID
    ? emailjs.send(
        SERVICE_ID,
        CLIENT_TEMPLATE_ID,
        {
          ...sharedParams,
          to_email: SITE.email,
          toEmail: SITE.email,
          reply_to: payload.email,
          replyTo: payload.email,
        },
        { publicKey: PUBLIC_KEY }
      )
    : Promise.reject(new Error('VITE_EMAILJS_CLIENT_TEMPLATE_ID is not set.'));

  const userPromise = USER_TEMPLATE_ID
    ? emailjs.send(
        SERVICE_ID,
        USER_TEMPLATE_ID,
        {
          ...sharedParams,
          to_email: payload.email,
          toEmail: payload.email,
          reply_to: SITE.email,
          replyTo: SITE.email,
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
