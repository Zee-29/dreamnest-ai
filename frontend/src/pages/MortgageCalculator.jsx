import { useState, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FiInfo } from "react-icons/fi";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const formatINR = (n) =>
  `₹${Math.round(n).toLocaleString("en-IN")}`;

const MortgageCalculator = () => {
  const location = useLocation();
  const prefillPrice = location.state?.price;

  const [principal, setPrincipal] = useState(prefillPrice || 5000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);
  const [downPayment, setDownPayment] = useState(prefillPrice ? Math.round(prefillPrice * 0.2) : 1000000);

  const loanAmount = Math.max(principal - downPayment, 0);

  const { emi, totalInterest, totalPayment } = useMemo(() => {
    const monthlyRate = rate / 12 / 100;
    const months = tenure * 12;
    if (monthlyRate === 0 || months === 0) {
      return { emi: loanAmount / (months || 1), totalInterest: 0, totalPayment: loanAmount };
    }
    const emiValue =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    const total = emiValue * months;
    return { emi: emiValue, totalInterest: total - loanAmount, totalPayment: total };
  }, [loanAmount, rate, tenure]);

  const chartData = [
    { name: "Principal", value: loanAmount },
    { name: "Interest", value: totalInterest },
  ];
  const COLORS = ["#6B4C93", "#FFB0CC"];

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-semibold text-plum-dark">Mortgage / EMI calculator</h1>
        <p className="text-plum-dark/60 mt-2">Play with the numbers until the monthly payment feels right.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8 space-y-7">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-plum-dark/80">Property price</label>
              <span className="font-mono font-semibold text-plum-dark">{formatINR(principal)}</span>
            </div>
            <input
              type="range"
              min="500000"
              max="50000000"
              step="100000"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full accent-plum"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-plum-dark/80">Down payment</label>
              <span className="font-mono font-semibold text-plum-dark">{formatINR(downPayment)}</span>
            </div>
            <input
              type="range"
              min="0"
              max={principal}
              step="50000"
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full accent-plum"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-plum-dark/80">Interest rate (annual)</label>
              <span className="font-mono font-semibold text-plum-dark">{rate}%</span>
            </div>
            <input
              type="range"
              min="4"
              max="15"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-plum"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-plum-dark/80">Loan tenure</label>
              <span className="font-mono font-semibold text-plum-dark">{tenure} years</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full accent-plum"
            />
          </div>

          <p className="flex items-start gap-2 text-xs text-plum-dark/50">
            <FiInfo className="shrink-0 mt-0.5" />
            This is an estimate for planning purposes only — actual rates and eligibility depend on your lender.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-8 flex flex-col">
          <p className="text-sm text-plum-dark/60 mb-1">Your estimated monthly payment</p>
          <p className="font-mono text-4xl font-bold text-plum mb-6">{formatINR(emi)}<span className="text-lg text-plum-dark/50">/mo</span></p>

          <div className="flex-1 min-h-[220px]">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={chartData} dataKey="value" innerRadius={60} outerRadius={90} paddingAngle={3}>
                  {chartData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatINR(value)} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-plum/10">
            <div>
              <p className="text-xs text-plum-dark/50 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-plum inline-block" /> Loan amount
              </p>
              <p className="font-mono font-semibold text-plum-dark">{formatINR(loanAmount)}</p>
            </div>
            <div>
              <p className="text-xs text-plum-dark/50 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-dark inline-block" /> Total interest
              </p>
              <p className="font-mono font-semibold text-plum-dark">{formatINR(totalInterest)}</p>
            </div>
            <div className="col-span-2 pt-2 border-t border-plum/10">
              <p className="text-xs text-plum-dark/50">Total payment over {tenure} years</p>
              <p className="font-mono font-semibold text-plum-dark text-lg">{formatINR(totalPayment + downPayment)}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MortgageCalculator;
