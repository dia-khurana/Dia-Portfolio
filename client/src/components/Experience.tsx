import Section from "./Section";
import { portfolioData } from "@/data/portfolio";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Briefcase, Award } from "lucide-react";

export default function Experience() {
  const { experience, positions } = portfolioData;

  return (
    <Section id="experience" title="Experience" subtitle="Professional journey and leadership roles" background="muted">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Work Experience */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded-full text-primary">
              <Briefcase className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold font-display">Work History</h3>
          </div>

          <div className="relative border-l border-primary/20 ml-5 pl-8 space-y-10">
            {experience.map((job, index) => (
              <div key={index} className="relative">
                <span className="absolute -left-[39px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary" />
                
                <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                      <CardTitle className="text-xl font-bold text-primary">{job.title}</CardTitle>
                      <Badge variant="outline" className="w-fit">{job.period}</Badge>
                    </div>
                    <p className="text-lg font-medium text-foreground">{job.company}</p>
                    <p className="text-sm text-muted-foreground mb-4">{job.location}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 list-disc pl-4 text-muted-foreground text-sm leading-relaxed marker:text-primary/70">
                      {job.description.map((desc, i) => (
                        <li key={i}>{desc}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Positions of Responsibility */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded-full text-primary">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold font-display">Leadership</h3>
          </div>

          <div className="grid gap-4">
            {positions.map((pos, index) => (
              <Card key={index} className="group hover:border-primary/50 transition-colors">
                <CardContent className="p-5 flex flex-col sm:flex-row justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">{pos.role}</h4>
                    <p className="text-sm text-muted-foreground">{pos.org}</p>
                  </div>
                  <div className="shrink-0 text-sm font-medium text-primary/80 bg-primary/5 px-3 py-1 rounded-full h-fit w-fit">
                    {pos.period}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
