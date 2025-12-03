import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import type { Language } from "../lib/i18n";
import { translations } from "../lib/i18n";
import { LanguageSelector } from "./LanguageSelector";
import { Leaf, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Header({ currentLang, onLanguageChange }: HeaderProps) {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const t = translations[currentLang];

  const navItems = [
    { href: "https://www.growen.uz/", label: t.nav.home, isExternal: false },
    { href: "/contact", label: t.nav.contact, isExternal: false },
  ];

  const externalItems = [
    { label: t.nav.features, url: "https://www.growen.uz/" },
    { label: t.nav.about, url: "https://www.growen.uz/" },
  ];

  const isActive = (href: string) => {
    return location.pathname === href;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link
            to="/contact"
            className="flex items-center gap-2 sm:gap-3"
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="bg-primary/10 p-2 rounded-xl">
              <Leaf className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            </div>
            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              Growen
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-base font-medium transition-colors ${
                  isActive(item.href)
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            {externalItems.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-medium text-foreground hover:text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSelector 
              currentLang={currentLang} 
              onLanguageChange={onLanguageChange}
            />

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-foreground" />
              ) : (
                <Menu className="h-6 w-6 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 bg-black/50 z-40 mt-16"
              onClick={() => setIsMenuOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg z-50"
            >
              <div className="container mx-auto px-4 py-4">
                <nav className="flex flex-col space-y-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`py-3 px-4 rounded-lg text-base font-medium transition-colors ${
                        isActive(item.href)
                          ? "bg-primary/10 text-primary font-semibold"
                          : "text-foreground hover:bg-muted hover:text-primary"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  
                  {externalItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMenuOpen(false)}
                      className="py-3 px-4 rounded-lg text-base font-medium text-left text-foreground hover:bg-muted hover:text-primary transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                  
                  {/* Mobile language selector */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex flex-col gap-2">
                      {(['en', 'ru', 'uz'] as Language[]).map((lang) => (
                        <button
                          key={lang}
                          onClick={() => {
                            onLanguageChange(lang);
                            setIsMenuOpen(false);
                          }}
                          className={`py-3 px-4 rounded-lg text-base font-medium text-left transition-colors ${
                            currentLang === lang
                              ? 'bg-primary text-primary-foreground'
                              : 'text-foreground hover:bg-muted'
                          }`}
                        >
                          {lang === 'en' && '🇺🇸 English'}
                          {lang === 'ru' && '🇷🇺 Русский'}
                          {lang === 'uz' && '🇺🇿 O\'zbekcha'}
                        </button>
                      ))}
                    </div>
                  </div>
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}