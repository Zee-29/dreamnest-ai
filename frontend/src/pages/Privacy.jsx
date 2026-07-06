const sections = [
  {
    title: "1. Information we collect",
    body: "We collect information you provide directly, such as your name, email, and phone number when you register, and search preferences you share with our AI assistant. We also collect standard usage data like pages visited and searches performed.",
  },
  {
    title: "2. How we use your information",
    body: "We use your information to provide and improve DreamNest AI's services, personalize property recommendations, communicate with you about your account, and maintain the security of our platform.",
  },
  {
    title: "3. AI assistant conversations",
    body: "Messages you send to the AI assistant are processed to extract search criteria (city, budget, property type, etc.) and are used solely to return relevant property matches. We do not sell this data to third parties.",
  },
  {
    title: "4. Data sharing",
    body: "We do not sell your personal data. We may share limited information with property agents you choose to contact, and with service providers who help us operate the platform, under confidentiality obligations.",
  },
  {
    title: "5. Data security",
    body: "We use industry-standard measures, including encrypted passwords and secure connections, to protect your information. No system is perfectly secure, and we encourage you to use a strong, unique password.",
  },
  {
    title: "6. Your rights",
    body: "You can access, update, or delete your account information at any time from your dashboard. Contact us if you'd like assistance exercising any privacy rights available in your jurisdiction.",
  },
  {
    title: "7. Changes to this policy",
    body: "We may update this policy occasionally. Continued use of DreamNest AI after changes take effect constitutes acceptance of the revised policy.",
  },
];

const Privacy = () => (
  <section className="max-w-3xl mx-auto px-6 py-16">
    <h1 className="text-3xl md:text-4xl font-semibold text-plum-dark mb-3">Privacy policy</h1>
    <p className="text-plum-dark/50 text-sm mb-10">Last updated: January 2026</p>

    <div className="space-y-8">
      {sections.map((s) => (
        <div key={s.title}>
          <h2 className="text-lg font-semibold text-plum-dark mb-2">{s.title}</h2>
          <p className="text-plum-dark/70 leading-relaxed text-sm">{s.body}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Privacy;
