import { isEmailJsConfigured, sendEnquiryEmails } from '@/lib/emailjs';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

export type EnquirySubmissionInput = {
  programmeId: string;
  programmeName: string;
  parentName: string;
  studentName: string;
  age: number;
  phone: string;
  email: string;
  message: string;
};

export type EnquiryReceipt = {
  referenceCode: string;
  savedToDb: boolean;
  clientEmailSent: boolean;
  userEmailSent: boolean;
  submittedAt: string;
  warnings: string[];
};

export async function submitEnquiry(
  input: EnquirySubmissionInput
): Promise<EnquiryReceipt> {
  const warnings: string[] = [];
  let savedToDb = false;
  let dbId: number | null = null;
  let submittedAt = new Date().toISOString();
  let referenceCode = `SJSA-${new Date().getFullYear()}-${String(
    Math.floor(1000 + Math.random() * 9000)
  )}`;

  // 1. Store in relational PostgreSQL database (Supabase)
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.rpc('submit_enquiry', {
      p_programme_id: input.programmeId,
      p_parent_name: input.parentName,
      p_student_name: input.studentName,
      p_student_age: input.age,
      p_phone: input.phone,
      p_email: input.email,
      p_message: input.message,
    });

    if (error || !data) {
      warnings.push(error?.message ?? 'Could not save enquiry to database.');
    } else {
      const receipt = data as {
        id: number;
        reference_code: string;
        created_at?: string;
      };
      savedToDb = true;
      dbId = receipt.id;
      if (receipt.reference_code) {
        referenceCode = receipt.reference_code;
      }
      submittedAt = receipt.created_at ?? submittedAt;
    }
  } else {
    warnings.push('Supabase is not configured in .env.');
  }

  // 2. Send academy notification + user acknowledgement via EmailJS
  let clientEmailSent = false;
  let userEmailSent = false;

  if (isEmailJsConfigured) {
    const emailResult = await sendEnquiryEmails({
      referenceCode,
      parentName: input.parentName,
      studentName: input.studentName,
      studentAge: input.age,
      phone: input.phone,
      email: input.email,
      programmeName: input.programmeName,
      message: input.message,
      submittedAt,
    });
    clientEmailSent = emailResult.clientSent;
    userEmailSent = emailResult.userSent;
    warnings.push(...emailResult.errors);

    if (savedToDb && dbId !== null && supabase) {
      await supabase.rpc('update_enquiry_email_status', {
        p_id: dbId,
        p_reference_code: referenceCode,
        p_client_sent: clientEmailSent,
        p_user_sent: userEmailSent,
      });
    }
  } else {
    warnings.push('EmailJS is not configured in .env.');
  }

  return {
    referenceCode,
    savedToDb,
    clientEmailSent,
    userEmailSent,
    submittedAt,
    warnings,
  };
}
