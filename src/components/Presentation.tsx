import { Download, ExternalLink, FileText } from 'lucide-react';
import { Reveal } from './Reveal';

const presentationPdf = '/EcoFuse-Giving-Plastic-Waste-a-Valuable-Second-Life.pdf';

export function PresentationSection() {
  return (
    <section id="presentation" className="relative py-24 lg:py-32 bg-slate-50 dark:bg-slate-900/50 section-padding overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-300/15 dark:bg-secondary-600/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-100 dark:bg-secondary-900/40 text-secondary-700 dark:text-secondary-300 text-xs font-bold uppercase tracking-[0.18em]">
                NSA 6.0 presentation
              </span>
              <h2 className="mt-5 font-display font-extrabold text-4xl sm:text-5xl text-slate-900 dark:text-white text-balance">Explore Our NSA 6.0 Pitch</h2>
              <p className="mt-5 text-lg text-slate-600 dark:text-slate-300 leading-relaxed text-balance">
                Discover EcoFuse, our two-pathway approach to transforming plastic waste into valuable material opportunities.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={presentationPdf} target="_blank" rel="noreferrer" className="btn-primary">
                <FileText className="w-5 h-5" />
                View Presentation
              </a>
              <a href={presentationPdf} download="EcoFuse-NSA-6.0-Presentation.pdf" className="btn-secondary">
                <Download className="w-5 h-5" />
                Download PDF
              </a>
              <a href={presentationPdf} target="_blank" rel="noreferrer" className="btn-ghost px-5">
                <ExternalLink className="w-5 h-5" />
                Open in New Tab
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div id="presentation-viewer" className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-2xl shadow-slate-900/10">
            <iframe
              src={presentationPdf}
              title="EcoFuse NSA 6.0 pitch presentation"
              className="block w-full h-[32rem] sm:h-[42rem] lg:h-[52rem]"
            />
          </div>
        </Reveal>

        <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400">The presentation is shown from the original EcoFuse PDF. Use the viewer controls to move through the pages.</p>
      </div>
    </section>
  );
}
