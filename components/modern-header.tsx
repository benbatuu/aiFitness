"use client"

import { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { Sparkles, Globe, Moon, Sun, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface ModernHeaderProps {
  locale: string
}

export function ModernHeader({ locale }: ModernHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [translations, setTranslations] = useState<any>(null)
  const { theme, setTheme } = useTheme()
  const router = useRouter()
  const pathname = usePathname()


  // Load translations
  useEffect(() => {
    const loadTranslations = async () => {
      try {
        const messages = await import(`@/i18n/messages/${locale}.json`)
        setTranslations(messages.default)
      } catch (error) {
        console.error('Failed to load translations:', error)
        // Fallback to English
        const fallback = await import(`@/i18n/messages/en.json`)
        setTranslations(fallback.default)
      }
    }
    loadTranslations()
  }, [locale])

  const t = (key: string) => {
    if (!translations?.header) return key
    return translations.header[key] || key
  }

  // Theme management
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }


  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsScrolled(scrollTop > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Language switching
  const locales = [
    { locale: "en", label: "English", flag: "🇺🇸" },
    { locale: "tr", label: "Türkçe", flag: "🇹🇷" },
    { locale: "fr", label: "Français", flag: "🇫🇷" },
    { locale: "de", label: "Deutsch", flag: "🇩🇪" },
    { locale: "es", label: "Español", flag: "🇪🇸" },
    { locale: "it", label: "Italiano", flag: "🇮🇹" },
    { locale: "pt", label: "Português", flag: "🇵🇹" },
    { locale: "ru", label: "Русский", flag: "🇷🇺" },
  ]

  const currentLocale = locales.find((l) => l.locale === locale)

  const handleLocaleChange = (newLocale: string) => {
    // Save current scroll position
    const currentScrollY = window.scrollY
    sessionStorage.setItem('scrollPosition', currentScrollY.toString())
    
    // Use router.replace for smoother transition
    const newPath = `/${newLocale}${pathname.substring(3)}`
    router.replace(newPath)
  }

  const navigationItems = [
    { key: "features", href: "#features" },
    { key: "howItWorks", href: "#how-it-works" },
    { key: "successStories", href: "#success-stories" },
    { key: "testimonials", href: "#testimonials" },
    { key: "pricing", href: "#pricing" },
    { key: "faq", href: "#faq" },
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 px-16 transition-all duration-300 ${
      isScrolled 
        ? 'backdrop-blur-sm bg-background/50' 
        : 'bg-transparent'
    }`}>
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl overflow-hidden bg-primary">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <span className="text-2xl font-bold tracking-tight text-foreground">
                {t('brandName')}
              </span>
              <div className="text-xs font-medium tracking-wider uppercase text-primary">
                {t('tagline')}
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item.key}
                className="relative px-4 py-2 font-semibold text-lg transition-all duration-300 group"
              >
                <span className="relative z-10 text-foreground">
                  {t(item.key)}
                </span>
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary/10" />
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 group-hover:w-full group-hover:left-0 transition-all duration-300 bg-primary" />
              </button>
            ))}
          </nav>

          {/* Right side controls */}
          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 backdrop-blur-sm bg-background/50 border-border"
                >
                  <Globe className="w-5 h-5" />
                  <span className="hidden sm:inline font-medium">
                    {currentLocale?.label}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {locales.map((l) => (
                  <DropdownMenuItem
                    key={l.locale}
                    onClick={() => handleLocaleChange(l.locale)}
                    className={locale === l.locale ? "bg-accent text-accent-foreground" : ""}
                  >
                    {l.flag} {l.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme Toggle */}
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="p-3 rounded-xl transition-all duration-300 backdrop-blur-sm bg-background/50 border-border"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
              <span className="sr-only">Toggle theme</span>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-3 rounded-xl transition-all duration-300 backdrop-blur-sm bg-background/50 border-border"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
              <span className="sr-only">Toggle menu</span>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-sm">
            <nav className="py-4 space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.key}
                  className="block w-full text-left px-4 py-2 font-semibold text-lg transition-all duration-300 hover:bg-accent rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(item.key)}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
