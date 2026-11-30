/*
  DRAFT legal pages written for this website (contact form, job applications,
  newsletter, cookies and Google Analytics). Have them reviewed by your lawyer before going live.
*/
const updated = "2026-11-28";

export const legal = {
  "privacy-policy": {
    title: "Privacy Policy",
    intro: "How Sedulous SoftTech collects, uses and protects the personal information you share through this website.",
    updated,
    sections: [
      {
        h: "Who we are",
        p: ["This website is run by Sedulous SoftTech, D-25, Sector 7, Noida, Uttar Pradesh 201301, India. You can reach us at info@seduloussoftech.com about anything in this policy."],
      },
      {
        h: "Information we collect",
        p: ["We only collect what you choose to send us, or what is needed to run the site:"],
        list: [
          "Contact form: your name, email, phone number (optional), the service you're interested in and your message.",
          "Job applications: your name, email, phone number, the role, any link you share, your message and your resume.",
          "Newsletter: your email address.",
          "Usage data: if you accept analytics cookies, anonymous information such as pages visited, device type and approximate location, collected through Google Analytics.",
        ],
      },
      {
        h: "How we use it",
        list: [
          "To reply to your enquiry and prepare estimates or proposals.",
          "To review job applications and contact candidates.",
          "To send the newsletter you signed up for (you can unsubscribe at any time).",
          "To understand which pages are useful and improve the website.",
        ],
        p: ["We do not sell or rent your personal information."],
      },
      {
        h: "Who we share it with",
        p: [
          "Your information is handled by our team and by service providers that help us run the site, such as our hosting, database and email providers, and Google Analytics if you allow it. They may only use it to provide their service to us.",
          "We may disclose information if required by law or to protect our rights.",
        ],
      },
      {
        h: "How long we keep it",
        list: [
          "Enquiries: up to 3 years, so we can follow up on projects.",
          "Job applications: up to 12 months, unless you ask us to delete them sooner.",
          "Newsletter: until you unsubscribe.",
        ],
      },
      {
        h: "Your choices and rights",
        p: [
          "You can ask to see, correct or delete the personal information we hold about you, or withdraw your consent, by emailing info@seduloussoftech.com. We'll respond within 30 days.",
          "You can change your cookie choice at any time from the link in the website footer.",
        ],
      },
      {
        h: "Security",
        p: ["We use encrypted connections (HTTPS), access controls and reputable providers to protect your information. No method of transmission over the internet is completely secure, but we work to protect it."],
      },
      {
        h: "Changes to this policy",
        p: ["We may update this policy from time to time. The date at the top shows when it last changed."],
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "The terms that apply when you use the Sedulous SoftTech website.",
    updated,
    sections: [
      { h: "Using this website", p: ["By using this website you agree to these terms. If you don't agree, please don't use the site."] },
      {
        h: "Information on the site",
        p: [
          "We work to keep the content accurate and up to date, but it is provided for general information only. It does not form an offer or a contract. Project scope, pricing and timelines are agreed separately in writing.",
        ],
      },
      {
        h: "Intellectual property",
        p: [
          "The text, design, graphics, logos and code of this website belong to Sedulous SoftTech unless stated otherwise. Client names and logos belong to their owners and are shown to describe our work.",
          "You may share links to our pages, but you may not copy or reuse our content for commercial purposes without written permission.",
        ],
      },
      {
        h: "Your submissions",
        p: ["When you send us a form, you confirm the information is accurate and that you have the right to share it. Please don't send confidential information through the contact form; we can sign an NDA before detailed discussions."],
      },
      {
        h: "Acceptable use",
        list: [
          "Don't attempt to break, overload or gain unauthorised access to the site.",
          "Don't send spam, malware or unlawful content through our forms.",
          "Don't misrepresent your identity when contacting us.",
        ],
      },
      { h: "Links to other sites", p: ["Links to other websites are provided for convenience. We are not responsible for their content or privacy practices."] },
      {
        h: "Limitation of liability",
        p: ["To the extent permitted by law, Sedulous SoftTech is not liable for any loss arising from the use of this website or reliance on its content."],
      },
      { h: "Governing law", p: ["These terms are governed by the laws of India. Any disputes are subject to the courts at Noida / Gautam Buddh Nagar, Uttar Pradesh."] },
      { h: "Contact", p: ["Questions about these terms: info@seduloussoftech.com."] },
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    intro: "Which cookies this website uses, why, and how you can control them.",
    updated,
    sections: [
      { h: "What cookies are", p: ["Cookies and similar storage are small pieces of data saved in your browser. They help a website remember choices and understand how it is used."] },
      {
        h: "Essential",
        p: ["Always on. These keep the website working and remember your cookie choice."],
        list: ["sedulous-consent (local storage): your cookie choice. Kept until you clear it.", "sedulous-loaded (session storage): makes sure the loading animation only shows once per visit."],
      },
      {
        h: "Analytics (only with your consent)",
        p: ["If you choose “Accept all”, we use Google Analytics to count visits and see which pages are useful. IP addresses are anonymised."],
        list: ["_ga, _ga_* (Google Analytics): distinguish visitors and sessions. Kept for up to 2 years."],
      },
      {
        h: "Managing cookies",
        p: [
          "You can change your choice at any time with “Cookie settings” in the footer. You can also block or delete cookies in your browser settings; the website will still work without analytics cookies.",
        ],
      },
      { h: "Contact", p: ["Questions about cookies: info@seduloussoftech.com."] },
    ],
  },
};
