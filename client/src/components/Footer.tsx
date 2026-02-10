import { portfolioData } from "@/data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { personal } = portfolioData;

  return (
    <footer className="py-8 bg-background border-t border-border">
      <div className="container mx-auto px-4 text-center">
        <p className="text-muted-foreground text-sm">
          &copy; {currentYear} {personal.name}. All rights reserved.
        </p>
        <p className="text-muted-foreground text-xs mt-2">
          Built with React & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
