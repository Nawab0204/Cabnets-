export const PROJECT_TYPES = [
  'Bespoke Media Wall',
  'Custom Storage',
  'Timber Wall Panelling',
  'Other Carpentry / Joinery',
  'Not Sure Yet',
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const CONTACT_METHODS = ['Phone', 'Email', 'Either'] as const;
export type ContactMethod = (typeof CONTACT_METHODS)[number];

export const TIMEFRAME_OPTIONS = [
  'Flexible',
  'Within 1–2 months',
  '3–6 months',
  'Planning ahead',
] as const;

export const BUDGET_OPTIONS = [
  'Prefer to discuss after assessment',
  'Under €3,000',
  '€3,000 – €6,000',
  '€6,000 – €10,000',
  '€10,000+',
] as const;

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;

export const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024; // 5 MB

export interface EnquiryAttachmentInput {
  name: string;
  type: string;
  size: number;
  dataUrl: string;
}

export interface EnquiryInput {
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  projectLocation: string;
  description: string;
  preferredContact: string;
  budgetRange?: string;
  timeframe?: string;
  privacyConsent: boolean;
  website?: string; // Honeypot field
  attachment?: EnquiryAttachmentInput | null;
}

export type EnquiryValidationErrors = Partial<
  Record<
    | 'fullName'
    | 'email'
    | 'phone'
    | 'projectType'
    | 'projectLocation'
    | 'description'
    | 'preferredContact'
    | 'budgetRange'
    | 'timeframe'
    | 'privacyConsent'
    | 'attachment'
    | 'form',
    string
  >
>;

export interface SanitizedEnquiry {
  fullName: string;
  email: string;
  phone: string;
  projectType: ProjectType;
  projectLocation: string;
  description: string;
  preferredContact: ContactMethod;
  budgetRange: string;
  timeframe: string;
  privacyConsent: true;
  attachment: {
    originalName: string;
    mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
    base64Data: string;
    byteSize: number;
  } | null;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s().-]{6,24}$/;

export function validateEnquiryInput(input: unknown): {
  valid: boolean;
  errors: EnquiryValidationErrors;
  sanitized: SanitizedEnquiry | null;
  isSpam: boolean;
} {
  if (!input || typeof input !== 'object') {
    return {
      valid: false,
      errors: { form: 'Invalid enquiry payload.' },
      sanitized: null,
      isSpam: false,
    };
  }

  const raw = input as Record<string, unknown>;
  const errors: EnquiryValidationErrors = {};

  // Honeypot check
  const website = typeof raw.website === 'string' ? raw.website.trim() : '';
  if (website.length > 0) {
    return {
      valid: false,
      errors: { form: 'Unable to process submission.' },
      sanitized: null,
      isSpam: true,
    };
  }

  const fullName = typeof raw.fullName === 'string' ? raw.fullName.trim() : '';
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length > 100) {
    errors.fullName = 'Name must be under 100 characters.';
  }

  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  const phone = typeof raw.phone === 'string' ? raw.phone.trim() : '';
  if (!phone) {
    errors.phone = 'Please enter a telephone number.';
  } else if (!PHONE_REGEX.test(phone)) {
    errors.phone = 'Please enter a valid telephone number (e.g. +353 87 437 7863).';
  }

  const projectType = typeof raw.projectType === 'string' ? raw.projectType.trim() : '';
  if (!PROJECT_TYPES.includes(projectType as ProjectType)) {
    errors.projectType = 'Please select a project type.';
  }

  const projectLocation =
    typeof raw.projectLocation === 'string' ? raw.projectLocation.trim() : '';
  if (projectLocation.length < 2) {
    errors.projectLocation = 'Please enter your town or area in Galway.';
  } else if (projectLocation.length > 120) {
    errors.projectLocation = 'Location must be under 120 characters.';
  }

  const description =
    typeof raw.description === 'string' ? raw.description.trim() : '';
  if (description.length < 15) {
    errors.description =
      'Please share a brief outline of your project (at least 15 characters).';
  } else if (description.length > 3000) {
    errors.description = 'Description must be under 3,000 characters.';
  }

  const preferredContact =
    typeof raw.preferredContact === 'string' ? raw.preferredContact.trim() : '';
  if (!CONTACT_METHODS.includes(preferredContact as ContactMethod)) {
    errors.preferredContact = 'Please select a preferred contact method.';
  }

  const budgetRange =
    typeof raw.budgetRange === 'string' && raw.budgetRange.trim().length > 0
      ? raw.budgetRange.trim()
      : 'Prefer to discuss after assessment';
  if (!BUDGET_OPTIONS.includes(budgetRange as (typeof BUDGET_OPTIONS)[number])) {
    errors.budgetRange = 'Please select a valid budget option.';
  }

  const timeframe =
    typeof raw.timeframe === 'string' && raw.timeframe.trim().length > 0
      ? raw.timeframe.trim()
      : 'Flexible';
  if (!TIMEFRAME_OPTIONS.includes(timeframe as (typeof TIMEFRAME_OPTIONS)[number])) {
    errors.timeframe = 'Please select a valid timeframe option.';
  }

  const privacyConsent = raw.privacyConsent === true;
  if (!privacyConsent) {
    errors.privacyConsent =
      'Please confirm you agree to our Privacy Policy so we can respond to your enquiry.';
  }

  let validatedAttachment: SanitizedEnquiry['attachment'] = null;
  if (raw.attachment !== undefined && raw.attachment !== null) {
    if (typeof raw.attachment !== 'object') {
      errors.attachment = 'Invalid reference photograph payload.';
    } else {
      const att = raw.attachment as Record<string, unknown>;
      const attName = typeof att.name === 'string' ? att.name.trim() : 'reference';
      const attType = typeof att.type === 'string' ? att.type.trim() : '';
      const dataUrl = typeof att.dataUrl === 'string' ? att.dataUrl.trim() : '';

      if (
        !ALLOWED_IMAGE_MIME_TYPES.includes(
          attType as (typeof ALLOWED_IMAGE_MIME_TYPES)[number]
        )
      ) {
        errors.attachment = 'Only JPG, PNG, or WebP photographs are supported.';
      } else {
        const prefix = `data:${attType};base64,`;
        if (!dataUrl.startsWith(prefix)) {
          errors.attachment = 'Uploaded file format does not match its extension.';
        } else {
          const base64Data = dataUrl.slice(prefix.length);
          const estimatedBytes = Math.floor((base64Data.length * 3) / 4);
          if (estimatedBytes <= 0 || estimatedBytes > MAX_ATTACHMENT_BYTES) {
            errors.attachment = 'Reference photograph must be 5 MB or smaller.';
          } else {
            validatedAttachment = {
              originalName: attName.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80),
              mimeType: attType as 'image/jpeg' | 'image/png' | 'image/webp',
              base64Data,
              byteSize: estimatedBytes,
            };
          }
        }
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      valid: false,
      errors,
      sanitized: null,
      isSpam: false,
    };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      fullName,
      email,
      phone,
      projectType: projectType as ProjectType,
      projectLocation,
      description,
      preferredContact: preferredContact as ContactMethod,
      budgetRange,
      timeframe,
      privacyConsent: true,
      attachment: validatedAttachment,
    },
    isSpam: false,
  };
}
