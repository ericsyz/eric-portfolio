interface ExperienceCard {
  id: number;
  title: string;
  role: string;
  period: string;
  description: string;
  monogram: string;
}

const experienceCards: ExperienceCard[] = [
  {
    id: 1,
    title: "New York Life",
    role: "AI Engineer Intern",
    period: "May 2026 – Present",
    description: "Building an agentic RAG system for automated information retrieval and insight generation, orchestrating workflows and evaluation on AWS Bedrock and Domino Data Labs, and benchmarking OpenSearch- and LlamaIndex-based retrieval pipelines across enterprise datasets.",
    monogram: "NYL",
  },
  {
    id: 2,
    title: "Core42",
    role: "Software Engineer Intern",
    period: "May 2025 – Aug 2025",
    description: "Engineered a 6-node highly-available Kubernetes cluster (3 control nodes, NGINX Ingress load balancing) supporting ~185 pods for GPT batch processing, fine-tuning, and inference, with full ELK logging and automated, reproducible deployments.",
    monogram: "C42",
  },
  {
    id: 3,
    title: "WW (Weight Watchers)",
    role: "Software Engineer Intern",
    period: "May 2023 – Aug 2023",
    description: "Cut traffic to a core service handling 500k+ requests/min by ~12% in Scala, dropping a key endpoint's average response time from 22.1 to 18.4 ms and easing throughput pressure 14×, while writing unit/integration tests and mentoring new interns.",
    monogram: "WW",
  },
];

export default function Experience(): React.JSX.Element {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-12 text-center">
          Work Experience
        </h2>
        <div className="flex flex-col gap-6">
          {experienceCards.map((card) => (
            <div
              key={card.id}
              className="bg-gradient-to-r from-slate-950 via-emerald-950 to-slate-950 backdrop-blur-sm rounded-xl p-6 border-l-4 border-emerald-600 hover:shadow-2xl hover:shadow-emerald-900/50 transition-shadow flex items-center gap-5"
            >
              <div className="shrink-0 w-16 h-16 lg:w-20 lg:h-20 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center">
                <span className="text-lg lg:text-xl font-bold text-emerald-300">
                  {card.monogram}
                </span>
              </div>
              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                  <h3 className="text-xl font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="text-white/40 text-xs">{card.period}</p>
                </div>
                <p className="text-emerald-400 text-sm font-medium mb-2">
                  {card.role}
                </p>
                <p className="text-white/70 text-sm">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
