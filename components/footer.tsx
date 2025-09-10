"use client"

import { useTranslations } from "next-intl"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageSwitcher } from "@/components/language-switcher"

export function Footer() {
  const t = useTranslations('footer')

  const linkSections = [
    {
      title: t('links.product'),
      links: [
        { key: 'features', href: '#features' },
        { key: 'pricing', href: '#pricing' },
        { key: 'support', href: '#contact' }
      ]
    },
    {
      title: t('links.company'),
      links: [
        { key: 'about', href: '#about' },
        { key: 'blog', href: '#' },
        { key: 'careers', href: '#' }
      ]
    },
    {
      title: t('links.legal'),
      links: [
        { key: 'privacy', href: '#' },
        { key: 'terms', href: '#' }
      ]
    }
  ]

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">AI</span>
              </div>
              <span className="ml-2 text-xl font-bold text-foreground">Fitness</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-sm">
              {t('description')}
            </p>
            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>

          {/* Links */}
          {linkSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.key}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {t(`links.${link.key}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              {t('copyright')}
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
