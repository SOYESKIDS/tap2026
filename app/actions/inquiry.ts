'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';

export type InquiryFormState = {
  status: 'idle' | 'success' | 'error';
  message: string;
};

export const initialInquiryState: InquiryFormState = {
  status: 'idle',
  message: '',
};

const PHONE_PATTERN = /^[0-9+\-\s()]{7,20}$/;
const successState: InquiryFormState = {
  status: 'success',
  message: '상담 신청이 접수되었습니다. 빠르게 연락드리겠습니다!',
};

export async function submitInquiry(
  _prevState: InquiryFormState,
  formData: FormData,
): Promise<InquiryFormState> {
  // Honeypot: real users never see or fill this field. Bots that fill every
  // input get a fake success so they don't notice and keep retrying.
  if (formData.get('company_site')?.toString().trim()) {
    return successState;
  }

  const institutionName = formData.get('institutionName')?.toString().trim() ?? '';
  const contactName = formData.get('contactName')?.toString().trim() ?? '';
  const phone = formData.get('phone')?.toString().trim() ?? '';
  const message = formData.get('message')?.toString().trim() ?? '';

  if (!institutionName || !contactName || !phone) {
    return {
      status: 'error',
      message: '기관명, 담당자명, 연락처는 필수 입력 항목입니다.',
    };
  }

  if (institutionName.length > 100 || contactName.length > 100) {
    return {
      status: 'error',
      message: '기관명과 담당자명은 100자 이내로 입력해주세요.',
    };
  }

  if (!PHONE_PATTERN.test(phone)) {
    return {
      status: 'error',
      message: '연락처 형식을 다시 확인해주세요.',
    };
  }

  if (message.length > 2000) {
    return {
      status: 'error',
      message: '문의 내용은 2000자 이내로 입력해주세요.',
    };
  }

  try {
    const supabase = createSupabaseServerClient();
    const { error } = await supabase.from('inquiries').insert({
      institution_name: institutionName,
      contact_name: contactName,
      phone,
      message: message || null,
    });

    if (error) {
      return {
        status: 'error',
        message: '신청 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
      };
    }

    return successState;
  } catch {
    return {
      status: 'error',
      message: '서버 설정에 문제가 있습니다. 관리자에게 문의해주세요.',
    };
  }
}
