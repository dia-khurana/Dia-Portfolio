import Section from "./Section";
import { portfolioData } from "@/data/portfolio";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Mail, Phone, ExternalLink } from "lucide-react";

export default function About() {
  const { personal, education } = portfolioData;

  return (
    <Section id="about" title="About Me" subtitle="My journey, education, and career objectives">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card className="border-none shadow-sm bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6 md:p-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Career Objective</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {personal.about}
              </p>
            </CardContent>
          </Card>

          <div>
             <h3 className="text-xl font-semibold mb-4 px-2">Education</h3>
             <div className="space-y-4">
               {education.map((edu, index) => (
                 <Card key={index} className="overflow-hidden border-l-4 border-l-primary">
                   <CardContent className="p-6">
                     <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                       <h4 className="text-lg font-bold font-display">{edu.degree}</h4>
                       <Badge variant="secondary">{edu.period}</Badge>
                     </div>
                     <p className="text-primary font-medium mb-2">{edu.institution}</p>
                     <p className="text-muted-foreground text-sm">{edu.details}</p>
                   </CardContent>
                 </Card>
               ))}
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Details</h3>
              
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Location</p>
                  <p>{personal.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Email</p>
                  <a href={`mailto:${personal.email}`} className="hover:text-primary break-all">
                    {personal.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Phone</p>
                  <p>{personal.phone}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
}
