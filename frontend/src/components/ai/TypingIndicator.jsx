import { BsStars } from "react-icons/bs";

const TypingIndicator = () => (
  <div className="flex gap-3">
    <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 bg-butter text-plum-dark">
      <BsStars />
    </div>
    <div className="glass-card !shadow-none !rounded-3xl rounded-tl-md px-5 py-4 flex gap-1.5 items-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 bg-plum/50 rounded-full animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  </div>
);

export default TypingIndicator;
