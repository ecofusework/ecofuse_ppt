import { ArrowRight, FlaskConical, Layers3 } from 'lucide-react';
import { Reveal } from './Reveal';

const pathways = [
  {
    icon: Layers3,
    stage: 'Prototype',
    title: 'EcoFuse Paper',
    accent: 'primary',
    focus: 'Converting clean LDPE waste into reusable plastic-paper sheets.',
    evidence: 'Physical sheets have been formed and initial observations have been made.',
    next: 'Further testing, improvement and validation.',
  },
  {
    icon: FlaskConical,
    stage: 'Research',
    title: 'EcoFuse Bio-X',
    accent: 'accent',
    focus: 'Exploring biological conversion of plastic-derived materials into PHA bioplastics.',
    evidence: 'Research direction under investigation.',
    next: 'Feasibility research, expert guidance and scientific validation.',
  },
];

export function PathwayComparison() {
  return (
    <section id="pathways" className="relative py-24 lg:py-32 section-padding overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">One vision, two pathways</span>
            <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-slate-900 dark:text-white text-balance">
              Clear stages. <span className="gradient-text">Shared purpose.</span>
            </h2>
            <p className="mt-5 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              EcoFuse Paper is the current physical prototype. EcoFuse Bio-X is a separate research-stage initiative looking toward future possibilities.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-6">
          {pathways.map((pathway, index) => (
            <Reveal key={pathway.title} delay={index * 100}>
              <article className={`h-full rounded-3xl p-7 sm:p-9 border transition-all duration-500 hover:-translate-y-1 ${pathway.accent === 'primary' ? 'bg-primary-50/70 dark:bg-primary-950/40 border-primary-200 dark:border-primary-800' : 'bg-accent-50/70 dark:bg-accent-950/40 border-accent-200 dark:border-accent-800'}`}>
                <div className="flex items-center justify-between gap-4 mb-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${pathway.accent === 'primary' ? 'bg-primary-600' : 'bg-accent-700'}`}>
                    <pathway.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${pathway.accent === 'primary' ? 'bg-primary-200 text-primary-800 dark:bg-primary-900 dark:text-primary-200' : 'bg-accent-200 text-accent-800 dark:bg-accent-900 dark:text-accent-200'}`}>
                    {pathway.stage} stage
                  </span>
                </div>
                <h3 className="font-display font-bold text-3xl text-slate-900 dark:text-white">{pathway.title}</h3>
                <div className="mt-8 space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Focus</span>
                    <p className="mt-2 text-slate-700 dark:text-slate-200 leading-relaxed">{pathway.focus}</p>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Current evidence</span>
                    <p className="mt-2 text-slate-700 dark:text-slate-200 leading-relaxed">{pathway.evidence}</p>
                  </div>
                  <div className="pt-5 border-t border-slate-200/80 dark:border-white/10">
                    <div className="flex items-start gap-3">
                      <ArrowRight className={`w-5 h-5 mt-0.5 flex-shrink-0 ${pathway.accent === 'primary' ? 'text-primary-600 dark:text-primary-400' : 'text-accent-700 dark:text-accent-400'}`} />
                      <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Next steps</span>
                        <p className="mt-2 text-slate-700 dark:text-slate-200 leading-relaxed">{pathway.next}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-8 text-center rounded-2xl bg-slate-900 dark:bg-slate-800 px-6 py-6">
            <p className="text-lg text-slate-200">
              Together, both pathways support one clear idea: <span className="font-semibold text-primary-300">giving plastic waste a valuable second life.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
