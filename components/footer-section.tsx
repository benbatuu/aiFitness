"use client"

import { useTheme } from "next-themes"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Colors } from "@/constants/Colors"

export function FooterSection() {
  const { theme } = useTheme()
  const params = useParams()
  const locale = params.locale as string
  const [translations, setTranslations] = useState<any>(null)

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
    if (!translations?.footer) return key
    
    // Handle nested keys
    const keys = key.split('.')
    let value = translations.footer
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        return key
      }
    }
    
    return typeof value === 'string' ? value : key
  }
  const companyLinks = [
    { labelKey: "links.privacy", href: "#" },
    { labelKey: "links.terms", href: "#" },
    { labelKey: "links.support", href: "#" },
    { labelKey: "links.about", href: "#" }
  ]

  const impactStats = [
    {
      value: "100K+",
      labelKey: "stats.users",
      color: "rgb(76, 175, 80)"
    },
    {
      value: "5M+",
      labelKey: "stats.workouts",
      color: "rgb(33, 150, 243)"
    },
    {
      value: "95%",
      labelKey: "stats.success",
      color: "rgb(67, 160, 71)"
    }
  ]

  return (
    <footer className="relative py-20 px-4 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div 
                className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
                style={{ backgroundColor: 'rgb(76, 175, 80)' }}
              >
                <span className="text-white font-bold text-xl">AI</span>
              </div>
              <span className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-800'
              }`}>
                {t('brandName')}
              </span>
            </div>
            
            <p className={`text-lg leading-relaxed mb-6 max-w-md ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {t('description')}
            </p>
            
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              {[1, 2, 3, 4].map((index) => (
                <div 
                  key={index}
                  className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: 'rgba(76, 175, 80, 0.082)' }}
                >
                  <div 
                    className="w-5 h-5 rounded-full"
                    style={{ backgroundColor: 'rgb(76, 175, 80)' }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className={`font-bold text-lg mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-800'
            }`}>
              {t('links.company')}
            </h4>
            <div className="space-y-3">
              {companyLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className={`block font-medium hover:opacity-80 transition-opacity ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}
                >
                  {t(link.labelKey)}
                </a>
              ))}
            </div>
          </div>

          {/* Impact Stats */}
          <div>
            <h4 className={`font-bold text-lg mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-800'
            }`}>
              {t('stats.title')}
            </h4>
            <div className="space-y-4">
              {impactStats.map((stat, index) => (
                <div key={index}>
                  <div 
                    className="text-2xl font-bold"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  <div className={`text-sm ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {t(stat.labelKey)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div 
          className="text-center pt-8 border-t"
          style={{ borderColor: 'rgba(224, 224, 224, 0.314)' }}
        >
          <p className={`text-lg ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {t('copyright')}
          </p>
        </div>
      </div>
    </footer>
  )
}
