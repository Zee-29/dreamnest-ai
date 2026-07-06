import { motion } from "framer-motion";
import { FiTarget, FiHeart, FiZap } from "react-icons/fi";

const values = [
  { icon: <FiTarget />, title: "Straightforward", text: "No hidden fees, no fake listings, no pressure. Just homes that actually match what you asked for." },
  { icon: <FiHeart />, title: "Human, assisted by AI", text: "The AI does the searching so real agents can spend their time on what matters — helping you decide." },
  { icon: <FiZap />, title: "Fast by default", text: "Describe what you want once. Get matches in seconds, not after five rounds of filter-clicking." },
];

const About = () => (
  <div>
    <section className="bg-warm-gradient py-20 px-6 text-center relative overflow-hidden">
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-rose/40 rounded-full blur-3xl" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-semibold text-plum-dark mb-5">
          We think finding a home shouldn't feel like a part-time job
        </h1>
        <p className="text-plum-dark/70 text-lg">
          DreamNest AI started as a simple idea: what if you could just describe your dream home out loud, and get real, matching listings back — instantly?
        </p>
      </motion.div>
    </section>

    <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
      <motion.img
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80"
        alt="Team collaborating in a bright modern office"
        className="rounded-4xl shadow-glass w-full h-[380px] object-cover"
      />
      <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <h2 className="text-3xl font-semibold text-plum-dark mb-4">Our story</h2>
        <p className="text-plum-dark/70 leading-relaxed mb-4">
          We built DreamNest AI after watching too many friends spend weekends buried in filter forms and browser tabs, comparing listings that all started to blur together.
        </p>
        <p className="text-plum-dark/70 leading-relaxed">
          So we flipped the model — instead of you learning the platform's language, the platform learns yours. Tell it what you want in plain words, and it translates that into a real search across genuine listings.
        </p>
      </motion.div>
    </section>

    <section className="max-w-6xl mx-auto px-6 pb-20">
      <h2 className="text-3xl font-semibold text-plum-dark text-center mb-12">What we believe in</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {values.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-8"
          >
            <div className="w-12 h-12 rounded-2xl bg-butter-light flex items-center justify-center text-xl text-plum mb-5">
              {v.icon}
            </div>
            <h3 className="font-semibold text-plum-dark text-lg mb-2">{v.title}</h3>
            <p className="text-plum-dark/60 text-sm leading-relaxed">{v.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  </div>
);

export default About;
