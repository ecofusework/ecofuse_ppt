import { FlaskConical, Search, ShieldCheck } from 'lucide-react';
import { Reveal } from './Reveal';

const researchCards = [
  {
    icon: Search,
    title: 'Our Research Direction',
    description: 'Explore the possibility of transforming plastic-derived materials into useful biological material products through research into biological conversion.',
  },
  {
    icon: FlaskConical,
    title: 'Why PHA?',
    description: 'PHA is a family of bioplastics with potential applications in sustainable material solutions. Its properties and suitability depend on the specific type and material requirements.',
  },
  {
    icon: ShieldCheck,
    title: 'Our Current Stage',
    description: 'EcoFuse Bio-X is currently at the research and feasibility-investigation stage. Further scientific study, expert guidance and validation are required.',
  },
];

export function BioX() {
  return (
    <section id="bio-x" className="relative py-24 lg:py-32 bg-slate-50 dark:bg-slate-900/50 section-padding overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-300/15 dark:bg-accent-600/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <Reveal>
          <div className="max-w-3xl mb-14">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-300 dark:border-accent-700 text-accent-700 dark:text-accent-300 text-xs font-bold uppercase tracking-[0.18em]">
              Research stage · Under investigation
            </span>
            <h2 className="mt-5 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 dark:text-white text-balance">
              EcoFuse <span className="text-accent-600 dark:text-accent-400">Bio-X</span>
            </h2>
            <p className="mt-3 text-xl font-medium text-accent-700 dark:text-accent-300">Exploring the next generation of sustainable materials.</p>
            <p className="mt-5 text-lg text-slate-600 dark:text-slate-300 leading-relaxed text-balance">
              EcoFuse Bio-X is our research-stage initiative exploring the biological conversion of plastic-derived materials into PHA bioplastics. PHA is a family of bioplastics with potential applications in more sustainable material solutions.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {researchCards.map((card, index) => (
            <Reveal key={card.title} delay={index * 100}>
              <article className="h-full rounded-3xl bg-white/80 dark:bg-slate-800/70 border border-accent-100 dark:border-accent-900/60 p-7 shadow-xl shadow-accent-900/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <div className="w-14 h-14 rounded-2xl bg-accent-100 dark:bg-accent-900/50 flex items-center justify-center mb-6">
                  <card.icon className="w-7 h-7 text-accent-700 dark:text-accent-300" />
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">{card.title}</h3>
                <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">{card.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl bg-accent-900 dark:bg-accent-950 px-6 py-5 text-white shadow-xl shadow-accent-900/10">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
              <FlaskConical className="w-5 h-5 text-accent-200" />
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-accent-50">
              Bio-X is a future research direction. It has not been demonstrated by EcoFuse and is not presented as a proven, validated, commercially ready or scalable process.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
