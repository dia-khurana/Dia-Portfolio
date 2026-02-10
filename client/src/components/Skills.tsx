import Section from "./Section";
import { portfolioData } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";

export default function Skills() {
  const { skills, certifications, achievements } = portfolioData;

  return (
    <Section id="skills" title="Skills & Achievements" subtitle="Technical expertise and recognitions" background="muted">
      
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Skills Column */}
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold font-display mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-primary rounded-full"></span>
              Technical Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.technical.map((skill, i) => (
                <Badge key={i} className="text-sm py-1 px-3 bg-white dark:bg-slate-800 text-foreground border shadow-sm hover:scale-105 transition-transform cursor-default">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold font-display mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-accent rounded-full"></span>
              Cloud & Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.cloud_tools.map((skill, i) => (
                <Badge key={i} variant="secondary" className="text-sm py-1 px-3 hover:scale-105 transition-transform cursor-default">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold font-display mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-muted-foreground rounded-full"></span>
              Soft Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.soft.map((skill, i) => (
                <Badge key={i} variant="outline" className="text-sm py-1 px-3 hover:scale-105 transition-transform cursor-default">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications & Achievements Column */}
        <div className="space-y-10">
          {/* Certifications */}
          <div className="bg-card rounded-2xl p-6 shadow-sm border border-border/50">
            <h3 className="text-xl font-bold font-display mb-6">Certifications</h3>
            <ul className="space-y-4">
              {certifications.map((cert, i) => (
                <li key={i} className="flex items-start gap-3 pb-3 border-b border-border/40 last:border-0 last:pb-0">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">{cert.name}</p>
                    <p className="text-sm text-primary/80">{cert.issuer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Achievements */}
          <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
            <h3 className="text-xl font-bold font-display mb-6 text-primary">Key Achievements</h3>
            <div className="space-y-4">
              {achievements.map((achieve, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm shadow-lg">
                      {i + 1}
                    </div>
                    {i !== achievements.length - 1 && <div className="w-0.5 flex-grow bg-primary/20 my-1"></div>}
                  </div>
                  <div className="pb-4">
                    <h4 className="font-bold text-lg">{achieve.title}</h4>
                    <p className="text-muted-foreground text-sm">{achieve.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
