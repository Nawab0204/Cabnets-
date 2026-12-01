import { Breadcrumb } from '../components/Breadcrumb';
import { BUSINESS_INFO } from '../data/siteData';

interface PrivacyPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div className="pt-16 bg-[#F7F5F0]">
      <section className="py-14 lg:py-20 border-b border-[#242522]/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <Breadcrumb
            items={[{ label: 'Home', path: '/' }, { label: 'Privacy Policy' }]}
            onNavigate={onNavigate}
          />
          <h1 className="mt-6 font-serif text-4xl sm:text-5xl font-medium text-[#242522]">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-[#77736C]">
            Devine Timberworks · Galway, Ireland
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8 text-[15px] leading-[1.7] text-[#77736C]">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#242522]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a quotation enquiry through our website, we collect the details you provide: your name, email address, telephone number, project location, project description, preferred contact details and any reference photographs you choose to upload.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-medium text-[#242522]">
              2. How Your Information Is Used
            </h2>
            <p className="mt-2">
              Your details are used solely to review your enquiry, discuss your project requirements, arrange a site assessment if appropriate and prepare your quotation. We do not sell, rent or share your personal details with third-party marketers.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-medium text-[#242522]">
              3. Data Retention &amp; Your Rights
            </h2>
            <p className="mt-2">
              We retain enquiry records only as long as necessary to respond to your request and manage any resulting project communication. You may request access to, correction of or deletion of your personal information at any time by contacting{' '}
              <a
                href={BUSINESS_INFO.emailHref}
                className="text-[#242522] underline underline-offset-4 decoration-[#76563F]"
              >
                {BUSINESS_INFO.email}
              </a>{' '}
              or calling{' '}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="text-[#242522] underline underline-offset-4 decoration-[#76563F]"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
