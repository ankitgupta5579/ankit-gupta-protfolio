import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { CreditCard, Database, Globe, Lock, MapPin, Server } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/resume';

function AnimatedGpaCounter() {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const target = 8.7;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Number((target * eased).toFixed(1)));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView]);

  return (
    <span ref={ref} className="font-display text-5xl font-extrabold text-white">
      {val.toFixed(1)}
    </span>
  );
}

const FLOW_SCENARIOS = {
  Checkout: {
    title: 'Safe E-Commerce Checkout',
    caption: 'Every price is calculated on the server—never trusted blindly from the browser.',
    nodes: [
      { label: 'Customer Cart', icon: Globe },
      { label: 'Node.js Server', icon: Server },
      { label: 'MongoDB Atlas', icon: Database },
      { label: 'Razorpay Paid', icon: CreditCard },
    ],
  },
  SignIn: {
    title: 'Protected User & Admin Access',
    caption: 'Passwords stay encrypted while signed tokens unlock protected user & admin routes.',
    nodes: [
      { label: 'Login Form', icon: Globe },
      { label: 'bcrypt Check', icon: Lock },
      { label: 'User Record', icon: Database },
      { label: 'Verified Access', icon: Server },
    ],
  },
  AIApp: {
    title: 'Live AI Web Applications',
    caption: 'Structured prompts turn everyday user goals into instant plans and health advice.',
    nodes: [
      { label: 'User Prompt', icon: Globe },
      { label: 'Prompt Logic', icon: Server },
      { label: 'AI Response', icon: Lock },
      { label: 'Cloud Hosted', icon: Database },
    ],
  },
} as const;

export function TechOrbitSection() {
  const [flowKey, setFlowKey] = useState<keyof typeof FLOW_SCENARIOS>('Checkout');
  const [activeCat, setActiveCat] = useState(SKILL_GROUPS[0].category);

  const flow = FLOW_SCENARIOS[flowKey];
  const currentGroup =
    SKILL_GROUPS.find((g) => g.category === activeCat) ?? SKILL_GROUPS[0];

  return (
    <section id="about" className="relative z-10 scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#A78BFA]">
              How Things Work Under the Hood
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Clear engineering, visual clarity.
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
            {PROFILE.location}
          </span>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Animated Live Data Flow Visual Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="studio-card rounded-3xl border border-white/12 p-6 sm:p-7 md:col-span-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-white">{flow.title}</h3>
                <p className="mt-0.5 text-xs text-slate-400">{flow.caption}</p>
              </div>
              <div className="flex gap-1.5">
                {(Object.keys(FLOW_SCENARIOS) as (keyof typeof FLOW_SCENARIOS)[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setFlowKey(k)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                      flowKey === k
                        ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white'
                        : 'bg-white/6 text-slate-300 hover:bg-white/12 hover:text-white'
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>

            {/* Animated 4-node flow with moving light pulse */}
            <div className="relative mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {flow.nodes.map((node, idx) => {
                const Icon = node.icon;
                return (
                  <motion.div
                    key={`${flowKey}-${node.label}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className="relative flex flex-col items-center rounded-2xl border border-white/10 bg-[#08090F]/80 p-4 text-center"
                  >
                    <motion.div
                      animate={{
                        boxShadow: [
                          '0 0 0 rgba(139,92,246,0)',
                          '0 0 22px rgba(139,92,246,0.55)',
                          '0 0 0 rgba(139,92,246,0)',
                        ],
                      }}
                      transition={{
                        duration: 2.4,
                        delay: idx * 0.55,
                        repeat: Infinity,
                      }}
                      className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6]/30 to-[#3B82F6]/20 text-[#C084FC]"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                    <span className="mt-3 text-xs font-semibold text-white">{node.label}</span>
                    <span className="mt-0.5 text-[10px] text-slate-400">Step 0{idx + 1}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Animated GPA Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="studio-card flex flex-col justify-between rounded-3xl border border-white/12 p-6 sm:p-7 md:col-span-4"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#8B5CF6]/20 px-3 py-1 text-xs font-semibold text-[#C084FC]">
                Academics
              </span>
              <span className="text-xs font-medium text-emerald-400">Class of 2027</span>
            </div>

            <div className="my-5">
              <AnimatedGpaCounter />
              <span className="ml-1.5 text-sm font-semibold text-slate-400">/ 10 GPA</span>
            </div>

            <div>
              <p className="text-sm font-semibold text-white">{PROFILE.institution}</p>
              <p className="mt-1 text-xs text-slate-400">
                12th: 72% · 10th: 64% · Howrah, West Bengal
              </p>
            </div>
          </motion.div>

          {/* Full-width Interactive Skill Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="studio-card rounded-3xl border border-white/12 p-6 sm:p-7 md:col-span-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-display text-lg font-bold text-white">Skills &amp; Tools</h3>
              <div className="flex flex-wrap gap-2">
                {SKILL_GROUPS.map((group) => {
                  const selected = group.category === activeCat;
                  return (
                    <button
                      key={group.category}
                      type="button"
                      onClick={() => setActiveCat(group.category)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        selected
                          ? 'bg-white text-[#07080F]'
                          : 'border border-white/10 bg-white/5 text-slate-300 hover:text-white'
                      }`}
                    >
                      {group.category}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentGroup.category}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-5 flex flex-wrap gap-2.5"
              >
                {currentGroup.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-white/10 bg-white/6 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#A78BFA]"
                  >
                    {item}
                  </span>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
