import { ArrowRight, CheckCircle2, FileText, Flame, Layers3, Recycle, Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';

const processStages = [
  { icon: Recycle, number: '01', title: 'Collection', description: 'Clean LDPE plastic waste' },
  { icon: Sparkles, number: '02', title: 'Preparation', description: 'Cleaning and preparation' },
  { icon: Flame, number: '03', title: 'Heat + compression', description: 'Layering and forming' },
  { icon: FileText, number: '04', title: 'Sheet formation', description: 'Reusable plastic-paper sheets' },
];

const observations = [
  'Continuous, flexible sheets have been formed.',
  'Water resistance has been observed.',
  'Writing is legible with suitable pens and markers.',
  'Further durability, strength and printing tests are still required.',
];

const applications = ['Reusable classroom materials', 'Menus and labels', 'Field guides', 'Reusable information sheets'];

export function EcoFusePaper() {
  return (
    <section id="paper" className="relative py-24 lg:py-32 section-padding overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary-300/15 dark:bg-primary-600/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <Reveal>
          <div className="max-w-3xl mb-14">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 text-xs font-bold uppercase tracking-[0.18em]">
              Prototype stage
            </span>
            <h2 className="mt-5 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 dark:text-white text-balance">
              EcoFuse <span className="gradient-text">Paper</span>
            </h2>
            <p className="mt-5 text-xl text-slate-600 dark:text-slate-300 leading-relaxed text-balance">
              EcoFuse Paper explores the conversion of clean LDPE plastic waste into durable, reusable plastic-paper sheets using heat and compression.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="glass-card p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
              <div>
                <span className="text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">The pathway</span>
                <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">From clean LDPE to a reusable sheet</h3>
              </div>
              <div className="inline-flex items-center gap-2 self-start lg:self-auto text-sm text-slate-500 dark:text-slate-400">
                <Layers3 className="w-4 h-4 text-primary-500" />
                Four-stage process overview
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {processStages.map((stage, index) => (
                <div key={stage.number} className="relative">
                  <div className="h-full rounded-2xl bg-primary-50/80 dark:bg-primary-950/50 border border-primary-100 dark:border-primary-900/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary-300 dark:hover:border-primary-700">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
                        <stage.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-display font-bold text-sm text-primary-600 dark:text-primary-400">{stage.number}</span>
                    </div>
                    <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white">{stage.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{stage.description}</p>
                  </div>
                  {index < processStages.length - 1 && (
                    <ArrowRight className="hidden lg:block absolute top-1/2 -right-3 z-10 w-6 h-6 -translate-y-1/2 text-primary-500 dark:text-primary-400" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6 mt-6">
          <Reveal delay={150}>
            <div className="h-full rounded-3xl bg-slate-900 dark:bg-slate-800 p-7 sm:p-9">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-primary-300" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary-300">Current observations</span>
                  <h3 className="mt-1 font-display font-bold text-2xl text-white">What the prototype shows</h3>
                </div>
              </div>
              <ul className="space-y-4">
                {observations.map((observation) => (
                  <li key={observation} className="flex items-start gap-3 text-slate-200 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary-300" />
                    <span>{observation}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 pt-6 border-t border-white/10 text-sm italic leading-relaxed text-slate-400">
                Biodegradability has not been established and no biodegradability claims are made at this stage.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="glass-card h-full p-7 sm:p-9">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary-600 dark:text-secondary-400">Potential applications</span>
              <h3 className="mt-2 font-display font-bold text-2xl text-slate-900 dark:text-white">Where the material could go</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                These are potential applications for continued exploration, not established commercial products.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3 mt-7">
                {applications.map((application) => (
                  <div key={application} className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                    <span className="w-2 h-2 rounded-full bg-secondary-500" />
                    {application}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
