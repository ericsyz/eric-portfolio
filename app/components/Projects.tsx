import Image from "next/image";

interface Project {
  id: number;
  label: string;
  title: string;
  description: string;
  venue: string;
  monogram: string;
  status: string;
  citation?: string;
  image?: string;
  link?: string;
}

const featuredProjects: Project[] = [
  {
    id: 1,
    label: "Speech · Pronunciation Assessment",
    title: "OpenEnded: An Open-Response Speech Corpus for Pronunciation Assessment",
    description:
      "A 1,000-utterance open-response L2-English speech corpus with expert annotations for accuracy, fluency, and prosody. Benchmarked eight LLM- and SSL-based scoring models (including Gemini audio-language models and wav2vec2/HuBERT), and fine-tuned a multi-task pronunciation model that raised mean correlation with human raters by 46%.",
    venue: "Columbia University",
    monogram: "CU",
    status: "Under Review · 2026",
    citation: "Chen, Y., Zhou, E., Ding, E., Shen, T., Zhou, Y. & Hirschberg, J. (2026).",
    image: "/projects/columbia_research.png",
  },
  {
    id: 2,
    label: "NLP · Interactive Narrative",
    title: "Generating Dynamic User-Guided Interactive Fiction Text Games",
    description:
      "A game engine that converts stories into playable text games, using a neural planner and LLM prompting to translate live user input into dynamically generated game logic. The planner identifies causal relationships and parses stories into causal chains of events with connected preconditions and effects.",
    venue: "Georgia Tech",
    monogram: "GT",
    status: "arXiv preprint · 2025",
    citation:
      "Zhou, E., Basavatia, S., Moontashir, S. & Riedl, M. (2025). Also: Chen, Z., Zhou, E., et al. — Ambient Adventures (WiNLP 2023).",
    image: "/projects/gt_research.png",
  },
  {
    id: 3,
    label: "Reinforcement Learning",
    title: "Influence Functions for Offline Reinforcement Learning",
    description:
      "A novel use of statistical influence functions to evaluate trajectories in offline RL 3–4 orders of magnitude faster than leave-one-out retraining. Validated on Gym environments with TD3/CQL, reaching 0.87 correlation with leave-one-out retraining while outperforming heuristic baselines such as return and TD-error.",
    venue: "Carnegie Mellon",
    monogram: "CMU",
    status: "Research · 2024",
    image: "/projects/cmu_research.png",
  },
];

export default function Projects(): React.JSX.Element {
  return (
    <section id="lab" className="py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-16 text-center">
          Research &amp; Publications
        </h2>
        {featuredProjects.map((project, index) => {
          const isEven = index % 2 === 1;

          return (
            <div key={project.id} className="mb-20 last:mb-0">
              <div
                className={`relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  isEven ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Text Content */}
                <div className={`${isEven ? "lg:col-start-2" : ""}`}>
                  <p className="text-emerald-400 text-lg lg:text-xl mb-2 font-medium">
                    {project.label}
                  </p>
                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-6">
                    {project.title}
                  </h3>
                  {/* Description Card - extends over visual */}
                  <div className="relative z-10 mb-4">
                    <div
                      className={`bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/10 shadow-lg ${
                        isEven ? "lg:ml-[-20%]" : "lg:w-[calc(100%+20%)]"
                      }`}
                    >
                      <p className="text-white/90 text-base lg:text-lg leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  {project.citation && (
                    <p className="text-white/40 text-sm italic">
                      {project.citation}
                    </p>
                  )}
                </div>

                {/* Visual: research figure or publication card */}
                <div className={`${isEven ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  {project.image ? (
                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white p-3 lg:p-4 shadow-2xl">
                      <div className="relative w-full h-full">
                        <Image
                          src={project.image}
                          alt={`${project.title} — figure`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-contain"
                        />
                      </div>
                      <span className="absolute bottom-2 right-3 text-emerald-700/80 text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                        {project.venue} · {project.status}
                      </span>
                    </div>
                  ) : (
                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-950 p-2 lg:p-3 shadow-2xl">
                      <div className="relative w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-emerald-900 via-slate-900 to-slate-950 flex flex-col items-center justify-center gap-5 text-center px-6">
                        <div className="absolute -inset-10 bg-emerald-500/10 blur-3xl"></div>
                        <div className="relative w-24 h-24 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center">
                          <span className="text-3xl font-bold text-emerald-300">
                            {project.monogram}
                          </span>
                        </div>
                        <p className="relative text-white text-xl font-semibold">
                          {project.venue}
                        </p>
                        <span className="relative inline-block text-emerald-300 text-sm font-medium px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30">
                          {project.status}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
