import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Upload,
  X,
} from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { BUSINESS_INFO } from '../data/siteData';
import {
  ALLOWED_IMAGE_MIME_TYPES,
  BUDGET_OPTIONS,
  CONTACT_METHODS,
  MAX_ATTACHMENT_BYTES,
  PROJECT_TYPES,
  TIMEFRAME_OPTIONS,
  validateEnquiryInput,
  type EnquiryAttachmentInput,
  type EnquiryValidationErrors,
} from '../utils/enquiryValidation';

interface ContactPageProps {
  onNavigate: (path: string) => void;
  initialProjectType?: string;
}

interface SubmissionReceipt {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  projectType: string;
  preferredContact: string;
}

export function ContactPage({
  onNavigate,
  initialProjectType,
}: ContactPageProps) {
  const validInitialType = PROJECT_TYPES.includes(
    initialProjectType as (typeof PROJECT_TYPES)[number]
  )
    ? initialProjectType!
    : 'Bespoke Media Wall';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(validInitialType);
  const [projectLocation, setProjectLocation] = useState('');
  const [preferredContact, setPreferredContact] = useState<string>('Phone');
  const [budgetRange, setBudgetRange] = useState<string>(BUDGET_OPTIONS[0]);
  const [timeframe, setTimeframe] = useState<string>(TIMEFRAME_OPTIONS[0]);
  const [description, setDescription] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');
  const [attachment, setAttachment] = useState<EnquiryAttachmentInput | null>(
    null
  );

  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (
      initialProjectType &&
      PROJECT_TYPES.includes(initialProjectType as (typeof PROJECT_TYPES)[number])
    ) {
      setProjectType(initialProjectType);
    }
  }, [initialProjectType]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (
      !ALLOWED_IMAGE_MIME_TYPES.includes(
        file.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number]
      )
    ) {
      setErrors((prev) => ({
        ...prev,
        attachment: 'Please select a JPG, PNG, or WebP photograph.',
      }));
      return;
    }

    if (file.size > MAX_ATTACHMENT_BYTES) {
      setErrors((prev) => ({
        ...prev,
        attachment: 'Please choose an image smaller than 5 MB.',
      }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAttachment({
          name: file.name,
          type: file.type,
          size: file.size,
          dataUrl: reader.result,
        });
        setErrors((prev) => ({ ...prev, attachment: undefined }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAttachment = () => {
    setAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setErrors((prev) => ({ ...prev, attachment: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      fullName,
      email,
      phone,
      projectType,
      projectLocation,
      description,
      preferredContact,
      budgetRange,
      timeframe,
      privacyConsent,
      website: websiteHoneypot,
      attachment,
    };

    const clientCheck = validateEnquiryInput(payload);
    if (!clientCheck.valid) {
      setErrors(clientCheck.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setErrors(
          data.errors || {
            form: 'Could not submit your enquiry right now. Please try again or call Rory directly.',
          }
        );
        setSubmitting(false);
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt,
        fullName: fullName.trim(),
        projectType,
        preferredContact,
      });
      setSubmitting(false);
    } catch {
      setErrors({
        form: 'A network error prevented your enquiry from sending. Please try again or call +353 87 437 7863.',
      });
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setReceipt(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setProjectLocation('');
    setDescription('');
    setPrivacyConsent(false);
    setAttachment(null);
    setErrors({});
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="pt-16 bg-[#F7F5F0]">
      {/* Page Header */}
      <section className="py-14 lg:py-20 border-b border-[#242522]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumb
            items={[{ label: 'Home', path: '/' }, { label: 'Contact & Quote' }]}
            onNavigate={onNavigate}
          />
          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#76563F] mb-3">
              Enquiries · Galway &amp; Surrounding Areas
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.08] tracking-tight text-[#242522]">
              Let&apos;s Talk About Your Project.
            </h1>
            <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.65] text-[#77736C]">
              Share an outline of what you&apos;re planning—whether a bespoke media wall, custom storage unit or decorative timber panelling—and Rory will come back to you to discuss the space and arrange a quotation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Direct Contact Sidebar */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="p-7 sm:p-8 bg-[#EAE6DE] border border-[#242522]/10 rounded-xs space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-[#242522]">
                    Direct Contact
                  </h2>
                  <p className="mt-2 text-sm text-[#77736C] leading-relaxed">
                    Prefer to speak directly? Call or email {BUSINESS_INFO.owner} to discuss your room and ideas.
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-[#242522]/10">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#77736C]">
                      Telephone
                    </span>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1 flex items-center gap-2.5 text-base font-medium text-[#242522] hover:text-[#76563F] transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#76563F] shrink-0" aria-hidden="true" />
                      <span>{BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#77736C]">
                      Email
                    </span>
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="mt-1 flex items-center gap-2.5 text-sm sm:text-base font-medium text-[#242522] hover:text-[#76563F] transition-colors break-all"
                    >
                      <Mail className="w-4 h-4 text-[#76563F] shrink-0" aria-hidden="true" />
                      <span>{BUSINESS_INFO.email}</span>
                    </a>
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#77736C]">
                      Location &amp; Service Area
                    </span>
                    <p className="mt-1 flex items-center gap-2.5 text-sm text-[#242522]">
                      <MapPin className="w-4 h-4 text-[#76563F] shrink-0" aria-hidden="true" />
                      <span>{BUSINESS_INFO.serviceArea}</span>
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#242522]/10 flex items-center gap-5 text-sm">
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#242522] underline underline-offset-4 decoration-[#76563F] hover:text-[#76563F]"
                  >
                    Instagram
                  </a>
                  <a
                    href={BUSINESS_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#242522] underline underline-offset-4 decoration-[#76563F] hover:text-[#76563F]"
                  >
                    Facebook
                  </a>
                </div>
              </div>

              <div className="p-6 border border-[#242522]/10 rounded-xs text-sm text-[#77736C] space-y-2">
                <h3 className="font-serif text-xl font-medium text-[#242522]">
                  Helpful to Include
                </h3>
                <p>
                  Rough wall width and ceiling height, your town or area in Galway, and a photo of the wall or alcove where possible.
                </p>
              </div>
            </aside>

            {/* Quotation Form */}
            <div className="lg:col-span-8">
              {receipt ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-8 sm:p-10 bg-[#EAE6DE]/60 border border-[#242522]/15 rounded-xs space-y-5"
                >
                  <div className="inline-flex items-center gap-2.5 text-[#242522]">
                    <CheckCircle2 className="w-6 h-6 text-[#76563F]" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#76563F]">
                      Enquiry Received
                    </span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#242522]">
                    Thank You, {receipt.fullName}.
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#77736C] max-w-xl">
                    Your {receipt.projectType.toLowerCase()} enquiry has been recorded under reference{' '}
                    <span className="font-semibold text-[#242522] tabular-nums">
                      {receipt.referenceId}
                    </span>
                    . Rory will review your project details and reach out via{' '}
                    <span className="lowercase">{receipt.preferredContact}</span>.
                  </p>

                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-6 py-3 bg-[#242522] text-[#F7F5F0] text-sm font-medium rounded-xs hover:bg-[#76563F] transition-colors cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/work')}
                      className="px-6 py-3 border border-[#242522]/25 text-sm font-medium text-[#242522] rounded-xs hover:border-[#242522] transition-colors cursor-pointer"
                    >
                      Browse Our Work
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="p-6 sm:p-10 bg-white/60 border border-[#242522]/12 rounded-xs space-y-6"
                >
                  <div className="border-b border-[#242522]/10 pb-5">
                    <h2 className="font-serif text-3xl font-medium text-[#242522]">
                      Request a Free Quotation
                    </h2>
                    <p className="mt-1.5 text-sm text-[#77736C]">
                      Fields marked with * are required.
                    </p>
                  </div>

                  {errors.form && (
                    <div
                      role="alert"
                      className="p-4 bg-[#76563F]/10 border border-[#76563F]/30 text-sm text-[#242522] flex items-start gap-2.5 rounded-xs"
                    >
                      <AlertCircle className="w-4 h-4 text-[#76563F] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{errors.form}</span>
                    </div>
                  )}

                  {/* Honeypot field for spam protection */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] w-px h-px overflow-hidden"
                  >
                    <label htmlFor="enquiry-website">Website</label>
                    <input
                      id="enquiry-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteHoneypot}
                      onChange={(e) => setWebsiteHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#242522] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        placeholder="e.g. Sarah Murphy"
                        className="w-full px-4 py-3 bg-[#F7F5F0] border border-[#242522]/20 rounded-xs text-sm text-[#242522] placeholder:text-[#77736C]/60 focus:border-[#76563F] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className="mt-1.5 text-xs text-[#76563F]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#242522] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 bg-[#F7F5F0] border border-[#242522]/20 rounded-xs text-sm text-[#242522] placeholder:text-[#77736C]/60 focus:border-[#76563F] focus:outline-none"
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 text-xs text-[#76563F]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#242522] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        placeholder="+353 87 000 0000"
                        className="w-full px-4 py-3 bg-[#F7F5F0] border border-[#242522]/20 rounded-xs text-sm text-[#242522] placeholder:text-[#77736C]/60 focus:border-[#76563F] focus:outline-none"
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 text-xs text-[#76563F]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="projectLocation"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#242522] mb-2"
                      >
                        Project Location *
                      </label>
                      <input
                        id="projectLocation"
                        name="projectLocation"
                        type="text"
                        required
                        value={projectLocation}
                        onChange={(e) => setProjectLocation(e.target.value)}
                        aria-invalid={Boolean(errors.projectLocation)}
                        aria-describedby={
                          errors.projectLocation ? 'projectLocation-error' : undefined
                        }
                        placeholder="e.g. Oranmore, Galway"
                        className="w-full px-4 py-3 bg-[#F7F5F0] border border-[#242522]/20 rounded-xs text-sm text-[#242522] placeholder:text-[#77736C]/60 focus:border-[#76563F] focus:outline-none"
                      />
                      {errors.projectLocation && (
                        <p
                          id="projectLocation-error"
                          className="mt-1.5 text-xs text-[#76563F]"
                        >
                          {errors.projectLocation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="projectType"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#242522] mb-2"
                      >
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full px-4 py-3 bg-[#F7F5F0] border border-[#242522]/20 rounded-xs text-sm text-[#242522] focus:border-[#76563F] focus:outline-none"
                      >
                        {PROJECT_TYPES.map((typeOption) => (
                          <option key={typeOption} value={typeOption}>
                            {typeOption}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredContact"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#242522] mb-2"
                      >
                        Preferred Contact Method *
                      </label>
                      <select
                        id="preferredContact"
                        name="preferredContact"
                        value={preferredContact}
                        onChange={(e) => setPreferredContact(e.target.value)}
                        className="w-full px-4 py-3 bg-[#F7F5F0] border border-[#242522]/20 rounded-xs text-sm text-[#242522] focus:border-[#76563F] focus:outline-none"
                      >
                        {CONTACT_METHODS.map((method) => (
                          <option key={method} value={method}>
                            {method}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="budgetRange"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#242522] mb-2"
                      >
                        Budget Guidance (Optional)
                      </label>
                      <select
                        id="budgetRange"
                        name="budgetRange"
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        className="w-full px-4 py-3 bg-[#F7F5F0] border border-[#242522]/20 rounded-xs text-sm text-[#242522] focus:border-[#76563F] focus:outline-none"
                      >
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="timeframe"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#242522] mb-2"
                      >
                        Preferred Timeframe (Optional)
                      </label>
                      <select
                        id="timeframe"
                        name="timeframe"
                        value={timeframe}
                        onChange={(e) => setTimeframe(e.target.value)}
                        className="w-full px-4 py-3 bg-[#F7F5F0] border border-[#242522]/20 rounded-xs text-sm text-[#242522] focus:border-[#76563F] focus:outline-none"
                      >
                        {TIMEFRAME_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#242522] mb-2"
                    >
                      Brief Project Description *
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      required
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={
                        errors.description ? 'description-error' : undefined
                      }
                      placeholder="Describe the room, approximate measurements if known, and the style or storage features you have in mind..."
                      className="w-full px-4 py-3 bg-[#F7F5F0] border border-[#242522]/20 rounded-xs text-sm text-[#242522] placeholder:text-[#77736C]/60 focus:border-[#76563F] focus:outline-none"
                    />
                    {errors.description && (
                      <p id="description-error" className="mt-1.5 text-xs text-[#76563F]">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  {/* Optional Reference Photograph Upload */}
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#242522] mb-2">
                      Room or Reference Photograph (Optional)
                    </span>

                    {attachment ? (
                      <div className="flex items-center justify-between gap-4 p-3.5 bg-[#EAE6DE] border border-[#242522]/15 rounded-xs">
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={attachment.dataUrl}
                            alt="Uploaded reference preview"
                            className="w-12 h-12 object-cover rounded-xs shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#242522] truncate">
                              {attachment.name}
                            </p>
                            <p className="text-xs text-[#77736C] tabular-nums">
                              {(attachment.size / 1024).toFixed(0)} KB
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleRemoveAttachment}
                          aria-label="Remove uploaded photograph"
                          className="p-2 text-[#242522]/70 hover:text-[#242522] cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="referenceImage"
                        className="flex items-center justify-between gap-4 px-4 py-3.5 bg-[#F7F5F0] border border-dashed border-[#242522]/30 hover:border-[#76563F] rounded-xs cursor-pointer transition-colors"
                      >
                        <span className="inline-flex items-center gap-2.5 text-sm text-[#77736C]">
                          <Upload className="w-4 h-4 text-[#76563F]" aria-hidden="true" />
                          <span>Attach a photo of your space or inspiration (JPG, PNG, WebP · max 5 MB)</span>
                        </span>
                        <input
                          ref={fileInputRef}
                          id="referenceImage"
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>
                    )}
                    {errors.attachment && (
                      <p className="mt-1.5 text-xs text-[#76563F]">
                        {errors.attachment}
                      </p>
                    )}
                  </div>

                  {/* Privacy Consent */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={privacyConsent}
                        onChange={(e) => setPrivacyConsent(e.target.checked)}
                        aria-invalid={Boolean(errors.privacyConsent)}
                        className="mt-1 w-4 h-4 accent-[#76563F] rounded-xs shrink-0"
                      />
                      <span className="text-xs sm:text-sm text-[#77736C] leading-relaxed">
                        I consent to Devine Timberworks storing these details to respond to my quotation enquiry in accordance with the{' '}
                        <a
                          href="/privacy"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/privacy');
                          }}
                          className="text-[#242522] underline underline-offset-4 decoration-[#76563F]"
                        >
                          Privacy Policy
                        </a>
                        . *
                      </span>
                    </label>
                    {errors.privacyConsent && (
                      <p className="mt-1.5 text-xs text-[#76563F]">
                        {errors.privacyConsent}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-[#242522] text-[#F7F5F0] text-sm font-medium tracking-[0.02em] rounded-xs hover:bg-[#76563F] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {submitting ? 'Sending Enquiry...' : 'Send Enquiry'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
