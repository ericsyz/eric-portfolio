/* eslint-disable @next/next/no-img-element */

interface Skill {
  name: string;
  icon?: string;
  text?: string;
}

const languages: Skill[] = [
  { name: "Python", icon: "/skills/python.svg" },
  { name: "Java", icon: "/skills/java.svg" },
  { name: "C++", icon: "/skills/cpp.svg" },
  { name: "C", icon: "/skills/c.svg" },
  { name: "Scala", icon: "/skills/scala.svg" },
  { name: "SQL", text: "SQL" },
  { name: "JavaScript", icon: "/skills/javascript.svg" },
  { name: "Swift", icon: "/skills/swift.svg" },
];

const tools: Skill[] = [
  { name: "PyTorch", icon: "/skills/pytorch.svg" },
  { name: "Hugging Face", icon: "/skills/huggingface.svg" },
  { name: "LlamaIndex", text: "🦙" },
  { name: "AWS Bedrock", icon: "/skills/aws.svg" },
  { name: "TensorFlow", icon: "/skills/tensorflow.svg" },
  { name: "CUDA", icon: "/skills/nvidia.svg" },
  { name: "Docker", icon: "/skills/docker.svg" },
  { name: "Kubernetes", icon: "/skills/kubernetes.svg" },
  { name: "OpenSearch", icon: "/skills/opensearch.svg" },
  { name: "ELK Stack", icon: "/skills/elastic.svg" },
  { name: "Spark", icon: "/skills/spark.svg" },
  { name: "Pandas", icon: "/skills/pandas.svg" },
  { name: "MongoDB", icon: "/skills/mongodb.svg" },
  { name: "React", icon: "/skills/react.svg" },
  { name: "REST API", text: "{ }" },
];

function SkillTile({ skill }: { skill: Skill }): React.JSX.Element {
  return (
    <div className="flex flex-col items-center gap-2 w-20">
      <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center p-3 shadow-md shadow-black/30 hover:scale-105 transition-transform">
        {skill.icon ? (
          <img
            src={skill.icon}
            alt={skill.name}
            className="max-w-full max-h-full object-contain"
          />
        ) : (
          <span className="text-emerald-600 font-bold text-sm">{skill.text}</span>
        )}
      </div>
      <span className="text-white/70 text-xs text-center leading-tight">
        {skill.name}
      </span>
    </div>
  );
}

export default function About(): React.JSX.Element {
  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-2xl max-w-6xl mx-auto">
            I&apos;m currently looking to join a team building{" "}
            <span className="text-emerald-400">AI systems that matter</span>
            <br />{" "}
            <span className="text-sm">
              across machine learning, AI engineering, and quantitative research
            </span>
          </p>
        </div>

        <div className="space-y-12">
          <div>
            <h3 className="text-center text-sm uppercase tracking-widest text-emerald-400 font-semibold mb-8">
              Languages
            </h3>
            <div className="flex flex-wrap justify-center gap-6">
              {languages.map((skill) => (
                <SkillTile key={skill.name} skill={skill} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-center text-sm uppercase tracking-widest text-emerald-400 font-semibold mb-8">
              Frameworks &amp; Tools
            </h3>
            <div className="flex flex-wrap justify-center gap-6">
              {tools.map((skill) => (
                <SkillTile key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
