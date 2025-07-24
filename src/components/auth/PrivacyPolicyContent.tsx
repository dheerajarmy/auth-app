import React from "react";

export const PrivacyPolicyContent: React.FC = () => {
  return (
    <div className="prose prose-gray dark:prose-invert max-w-none space-y-6">
      <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
        
        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            1. Information We Collect
          </h3>
          <p>
            We collect information you provide directly to us, such as when you create an account, use our services, or contact us for support.
          </p>
          <h4 className="font-medium text-gray-800 dark:text-gray-200 mt-3 mb-2">
            Information you provide to us:
          </h4>
          <ul className="list-disc list-inside ml-4 space-y-1">
            <li>Name and email address</li>
            <li>Password and authentication credentials</li>
            <li>Profile information</li>
            <li>Communications with us</li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            2. How We Use Your Information
          </h3>
          <p>
            We use the information we collect about you for the following purposes:
          </p>
          <ul className="list-disc list-inside ml-4 space-y-1">
            <li>To provide, maintain, and improve our services</li>
            <li>To process transactions and send related information</li>
            <li>To send technical notices, updates, security alerts, and support messages</li>
            <li>To respond to your comments, questions, and customer service requests</li>
            <li>To communicate with you about products, services, and events</li>
            <li>To monitor and analyze trends, usage, and activities</li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            3. Information Sharing and Disclosure
          </h3>
          <p>
            We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this privacy policy.
          </p>
          <h4 className="font-medium text-gray-800 dark:text-gray-200 mt-3 mb-2">
            We may share your information in the following situations:
          </h4>
          <ul className="list-disc list-inside ml-4 space-y-1">
            <li>With your consent or at your direction</li>
            <li>With service providers who perform services on our behalf</li>
            <li>For legal reasons or to protect rights and safety</li>
            <li>In connection with a merger, sale, or business transfer</li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            4. Data Security
          </h3>
          <p>
            We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            5. Data Retention
          </h3>
          <p>
            We retain your information for as long as your account is active or as needed to provide you services. We will retain and use your information as necessary to comply with our legal obligations, resolve disputes, and enforce our agreements.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            6. Your Rights and Choices
          </h3>
          <p>
            You have certain rights regarding your personal information:
          </p>
          <ul className="list-disc list-inside ml-4 space-y-1">
            <li>Access and update your account information</li>
            <li>Request deletion of your personal information</li>
            <li>Opt out of certain communications</li>
            <li>Request a copy of your data</li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            7. Cookies and Tracking Technologies
          </h3>
          <p>
            We use cookies and similar tracking technologies to collect and use personal information about you. For more information about our use of these technologies, please see our Cookie Policy.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            8. Third-Party Services
          </h3>
          <p>
            Our service may contain links to third-party websites or services. We are not responsible for the privacy practices of these third parties. We encourage you to read their privacy policies.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            9. Children's Privacy
          </h3>
          <p>
            Our service is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            10. Changes to This Privacy Policy
          </h3>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            11. Contact Us
          </h3>
          <p>
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <div className="ml-4">
            <p>Email: privacy@yourapp.com</p>
            <p>Address: 123 Privacy Street, Security City, SC 12345</p>
          </div>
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
