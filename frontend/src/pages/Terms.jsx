const sections = [
  {
    title: "1. Acceptance of terms",
    body: "By creating an account or using DreamNest AI, you agree to these terms of service. If you don't agree, please don't use the platform.",
  },
  {
    title: "2. Using the platform",
    body: "You agree to provide accurate information, keep your login credentials secure, and use DreamNest AI only for lawful purposes related to browsing, buying, selling, or renting property.",
  },
  {
    title: "3. Listings and accuracy",
    body: "Sellers and agents are responsible for the accuracy of their property listings. DreamNest AI does not independently verify every detail and is not liable for inaccuracies in third-party listings.",
  },
  {
    title: "4. AI-generated recommendations",
    body: "Property matches suggested by our AI assistant are generated based on your input and available listings. They are recommendations, not guarantees of suitability, availability, or accuracy.",
  },
  {
    title: "5. Account responsibilities",
    body: "You're responsible for all activity under your account. Notify us immediately if you suspect unauthorized access.",
  },
  {
    title: "6. Limitation of liability",
    body: "DreamNest AI is a platform connecting buyers, renters, sellers, and agents. We are not a party to any transaction and are not liable for disputes, losses, or damages arising from property transactions conducted through the platform.",
  },
  {
    title: "7. Changes to the service",
    body: "We may modify, suspend, or discontinue parts of the platform at any time. We'll do our best to notify users of significant changes in advance.",
  },
  {
    title: "8. Governing law",
    body: "These terms are governed by the laws of India, without regard to conflict of law principles.",
  },
];

const Terms = () => (
  <section className="max-w-3xl mx-auto px-6 py-16">
    <h1 className="text-3xl md:text-4xl font-semibold text-plum-dark mb-3">Terms of service</h1>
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

export default Terms;
