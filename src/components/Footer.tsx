import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import type { Language } from "../lib/i18n";
import { translations } from "../lib/i18n";

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const t = translations[lang];

  const footerLinks = [
    { key: "contact", href: "/contact", label: t.footer.links.contact },
    { key: "privacy", href: "https://growen.uz/privacy", label: t.footer.links.privacy },
    { key: "terms", href: "https://growen.uz/terms", label: t.footer.links.terms },
    { key: "support", href: "https://growen.uz/support", label: t.footer.links.support },
  ] as const;

  return (
    <footer className="bg-muted/30 border-t border-border py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-4 sm:space-y-6">
            <Link to="/contact" className="flex items-center gap-2 sm:gap-3">
              <div className="bg-primary/10 p-2 rounded-xl">
                <Leaf className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
              </div>
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                Growen
              </span>
            </Link>

            <p className="text-sm sm:text-base text-muted-foreground max-w-md">
              {t.footer.description}
            </p>

            <div className="flex flex-wrap justify-center gap-4 text-sm text-primary">
              {footerLinks.map((item) => {
                if (item.key === "contact") {
                  return (
                    <Link
                      key={item.key}
                      to={item.href}
                      className="hover:underline"
                    >
                      {item.label}
                    </Link>
                  );
                }
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="pt-4 sm:pt-6 border-t border-border w-full">
              <p className="text-sm text-muted-foreground">
                © {currentYear} Growen. {t.footer.rights}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}