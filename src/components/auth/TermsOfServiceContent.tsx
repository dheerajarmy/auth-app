import React from "react";

export const TermsOfServiceContent: React.FC = () => {
  return (
    <div className="prose prose-gray dark:prose-invert max-w-none space-y-4 sm:space-y-6">
      <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
        
        <section>
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2 sm:mb-3">
            1. Acceptance of Terms
          </h3>
          <p className="text-xs sm:text-sm">
            By accessing and using our authentication service, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            2. Use License
          </h3>
          <p>
            Permission is granted to temporarily download one copy of the materials on our website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
          </p>
          <ul className="list-disc list-inside ml-4 space-y-1">
            <li>modify or copy the materials</li>
            <li>use the materials for any commercial purpose or for any public display</li>
            <li>attempt to reverse engineer any software contained on our website</li>
            <li>remove any copyright or other proprietary notations from the materials</li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            3. Account Security
          </h3>
          <p>
            You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer. You agree to accept responsibility for all activities that occur under your account or password.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            4. Privacy Policy
          </h3>
          <p>
            Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information when you use our service. By using our service, you agree to the collection and use of information in accordance with our Privacy Policy.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            5. Prohibited Uses
          </h3>
          <p>
            You may not use our service:
          </p>
          <ul className="list-disc list-inside ml-4 space-y-1">
            <li>for any unlawful purpose or to solicit others to perform unlawful acts</li>
            <li>to violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
            <li>to infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
            <li>to harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
            <li>to submit false or misleading information</li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            6. Service Availability
          </h3>
          <p>
            We reserve the right to withdraw or amend our service, and any service or material we provide on the website, in our sole discretion without notice. We will not be liable if for any reason all or any part of the service is unavailable at any time or for any period.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            7. Limitation of Liability
          </h3>
          <p>
            In no event shall our company, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, punitive, consequential, or similar damages.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            8. Changes to Terms
          </h3>
          <p>
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            9. Contact Information
          </h3>
          <p>
            If you have any questions about these Terms of Service, please contact us at support@yourapp.com.
          </p>
        </section>

        <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};
