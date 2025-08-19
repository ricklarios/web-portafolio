import React from "react";
import BackHomeButton from "../components/BackHomeButton";

export default function LegalNotice() {
  return (
    <div className="p-5 max-w-4xl mx-auto px-6 py-12 text-gray-800">
      <BackHomeButton />
      <h1 className="text-3xl font-bold mb-6">Legal Notice (Disclaimer)</h1>
      <p className="mb-6">
        In compliance with Law 34/2002 of July 11, on Services of the
        Information Society and Electronic Commerce (LSSI-CE), the following
        information is provided regarding the website owner:
      </p>

      <p className="mb-6">
        <strong>Owner:</strong> [Your full name or project name] <br />
        <strong>Tax ID (if applicable):</strong> [Your ID or company
        registration number] <br />
        <strong>Address:</strong> [Your address or city] <br />
        <strong>Contact email:</strong> [your contact email]
      </p>

      <hr className="my-8" />

      <h2 className="text-2xl font-semibold mb-4">1. Purpose</h2>
      <p className="mb-6">
        This Legal Notice regulates access to, navigation, and use of the
        website <strong>[your domain name]</strong> (hereinafter, “the
        website”).
      </p>
      <p className="mb-6">
        Accessing or using this website grants the condition of user, which
        implies full and unreserved acceptance of all the provisions included in
        this Legal Notice.
      </p>

      <h2 className="text-2xl font-semibold mb-4">
        2. Intellectual and Industrial Property
      </h2>
      <p className="mb-6">
        All contents of the website (designs, texts, images, logos, source code,
        etc.) are owned by the site owner or by third parties who have
        authorized their use.
      </p>
      <p className="mb-6">
        Reproduction, distribution, public communication, or transformation of
        these contents without the express authorization of the owner is
        prohibited.
      </p>

      <h2 className="text-2xl font-semibold mb-4">3. Liability</h2>
      <p className="mb-4">The website owner is not responsible for:</p>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>Misuse of the information contained on the website by users.</li>
        <li>Damages or harm resulting from access to or use of the website.</li>
        <li>
          The existence of links to external sites, with users being solely
          responsible for accessing their content and conditions.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mb-4">4. External Links</h2>
      <p className="mb-6">
        This website may include links to third-party websites (such as
        Spotify). The owner is not responsible for the content, policies, or
        practices of such external websites.
      </p>

      <h2 className="text-2xl font-semibold mb-4">5. Applicable Law</h2>
      <p>
        This Legal Notice is governed by Spanish law. For any dispute that may
        arise regarding access to or use of the website, users submit to the
        courts and tribunals of the city of <strong>[your city]</strong>.
      </p>
    </div>
  );
}
