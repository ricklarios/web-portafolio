import React from "react";
import BackHomeButton from "../components/BackHomeButton";

export default function PrivacyPolicy() {
  return (
    <div className="p-5 max-w-4xl mx-auto px-6 py-12 text-gray-800">
      <BackHomeButton />
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      <p className="mb-6">
        At <strong>[Your Website/Portfolio Name]</strong>, we take users’
        privacy very seriously. This Privacy Policy explains how we collect,
        use, and protect personal data on our website.
      </p>
      <hr className="my-8" />

      <h2 className="text-2xl font-semibold mb-4">1. Data Controller</h2>
      <p className="mb-6">
        The data controller is:
        <br />
        <strong>[Your name or project name]</strong>
        <br />
        Contact email: <strong>[your contact email]</strong>
      </p>

      <h2 className="text-2xl font-semibold mb-4">2. Information We Collect</h2>
      <p className="mb-4">
        We do not request or permanently store personal data directly on our
        website (there is no registration or login system).
      </p>
      <p className="mb-4">
        However, some functionalities require the use of external services:
      </p>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>
          <strong>Spotify API:</strong> When the user chooses to connect their
          Spotify account, they will be redirected to Spotify’s official
          platform to authenticate. Once permission is granted, we may access
          basic account information (such as the user’s favorite artists).
        </li>
        <li>
          We do not collect Spotify passwords or credentials. Authentication is
          handled securely through Spotify’s official authorization system
          (OAuth 2.0).
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mb-4">3. Purpose of Processing</h2>
      <p className="mb-4">
        The information obtained from Spotify is used exclusively to:
      </p>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>
          Generate personalized playlist or music recommendations using
          Artificial Intelligence tools.
        </li>
        <li>Improve the user’s experience on our website.</li>
      </ul>
      <p className="mb-6">
        We will never use this information for other purposes, nor share it with
        third parties without explicit consent.
      </p>

      <h2 className="text-2xl font-semibold mb-4">4. Data Retention</h2>
      <p className="mb-4">Data obtained from Spotify:</p>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>Is not permanently stored on our servers.</li>
        <li>
          Is only used temporarily to generate the requested recommendation.
        </li>
        <li>Is deleted automatically once the session is completed.</li>
      </ul>

      <h2 className="text-2xl font-semibold mb-4">5. Users’ Rights</h2>
      <p className="mb-4">Users have the right to:</p>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>
          Revoke Spotify access at any time from their Spotify account settings.
        </li>
        <li>
          Request the deletion of any data temporarily processed by our
          application.
        </li>
        <li>
          Exercise their rights of access, rectification, erasure, and
          objection, in accordance with applicable data protection regulations,
          by contacting <strong>[your email]</strong>.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mb-4">6. Security</h2>
      <p className="mb-6">
        We adopt the necessary technical and organizational measures to
        guarantee the security of personal data and prevent alteration, loss, or
        unauthorized access or processing.
      </p>

      <h2 className="text-2xl font-semibold mb-4">7. Third-Party Services</h2>
      <p className="mb-6">
        Our website may contain links to external services (such as Spotify). We
        are not responsible for the privacy policies of such services, and we
        recommend consulting their terms and conditions directly.
      </p>

      <h2 className="text-2xl font-semibold mb-4">8. Changes</h2>
      <p>
        We reserve the right to modify this Privacy Policy at any time. Any
        changes will be published on this same page and will take effect
        immediately upon posting.
      </p>
    </div>
  );
}
