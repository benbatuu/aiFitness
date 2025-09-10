"use client"

import { 
  Users, 
  Star, 
  Award, 
  Shield, 
  Clock, 
  Apple, 
  Smartphone 
} from "lucide-react"
import { useTheme } from "next-themes"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Colors } from "@/constants/Colors"

export function DownloadSection() {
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
    if (!translations?.download) return key
    
    // Handle nested keys
    const keys = key.split('.')
    let value = translations.download
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        return key
      }
    }
    
    return typeof value === 'string' ? value : key
  }
  const stats = [
    {
      icon: Users,
      iconColor: "rgb(76, 175, 80)",
      textKey: "stats.users"
    },
    {
      icon: Star,
      iconColor: "rgb(251, 140, 0)",
      textKey: "stats.rating"
    },
    {
      icon: Award,
      iconColor: "rgb(67, 160, 71)",
      textKey: "stats.app"
    },
    {
      icon: Shield,
      iconColor: "rgb(33, 150, 243)",
      textKey: "stats.secure"
    }
  ]

  const features = [
    "features.noCard",
    "features.cancel",
    "features.fullAccess",
    "features.support"
  ]

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      {/* Animated Background */}
      <div 
        className="absolute inset-0"
      />
      
      {/* Floating Elements */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute top-10 left-10 w-32 h-32 rotate-45 rounded-2xl animate-pulse"
          style={{ backgroundColor: 'rgb(76, 175, 80)' }}
        />
        <div 
          className="absolute bottom-10 right-10 w-24 h-24 rotate-12 rounded-full animate-bounce"
          style={{ backgroundColor: 'rgb(33, 150, 243)' }}
        />
        <div 
          className="absolute top-1/2 left-1/4 w-16 h-16 rotate-45 rounded-lg animate-pulse"
          style={{ backgroundColor: 'rgb(67, 160, 71)' }}
        />
      </div>

      <div className="w-full mx-auto text-center relative z-10 px-48">
        {/* Main Card */}
        <div 
          className="backdrop-blur-2xl rounded-3xl p-16 shadow-lg"
        >
          {/* Stats */}
          <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <div key={index} className="flex items-center space-x-2">
                  <IconComponent className="w-5 h-5" style={{ color: stat.iconColor }} />
                  <span className={`font-semibold ${
                    theme === 'dark' ? 'text-white' : 'text-gray-800'
                  }`}>
                    {t(stat.textKey)}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Main Heading */}
          <h2 className={`text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            <span className="block">{t('title.part1')}</span>
            <span 
              className="block bg-gradient-to-r bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, rgb(76, 175, 80) 0%, rgb(33, 150, 243) 50%, rgb(67, 160, 71) 100%)'
              }}
            >
              {t('title.part2')}
            </span>
          </h2>

          {/* Description */}
          <p className={`text-2xl md:text-3xl mb-12 leading-relaxed max-w-4xl mx-auto ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {t('description')}
          </p>

          {/* Free Trial Badge */}
          <div 
            className="inline-flex items-center space-x-3 px-8 py-4 rounded-2xl mb-12 backdrop-blur-sm border shadow-lg"
            style={{ 
              backgroundColor: 'rgba(67, 160, 71, 0.082)', 
              borderColor: 'rgba(67, 160, 71, 0.19)' 
            }}
          >
            <Clock className="w-6 h-6" style={{ color: 'rgb(67, 160, 71)' }} />
            <span className="text-xl font-bold" style={{ color: 'rgb(67, 160, 71)' }}>
              {t('freeTrial')}
            </span>
          </div>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            {/* iOS Button */}
            <button 
              className="group relative px-12 py-6 rounded-2xl font-bold text-xl text-white shadow-2xl overflow-hidden min-w-[250px] hover:shadow-3xl transition-all duration-300"
              style={{ backgroundColor: 'rgb(76, 175, 80)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="flex items-center justify-center space-x-3 relative z-10">
                <Apple className="w-6 h-6" />
                <span>{t('download.ios')}</span>
              </span>
            </button>

            {/* Android Button */}
            <button 
              className="group relative px-12 py-6 rounded-2xl font-bold text-xl border-2 shadow-xl overflow-hidden min-w-[250px] backdrop-blur-sm hover:shadow-2xl transition-all duration-300"
              style={{ 
                color: 'rgb(33, 33, 33)', 
                borderColor: 'rgb(76, 175, 80)', 
                backgroundColor: 'rgba(245, 245, 245, 0.5)' 
              }}
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{ backgroundColor: 'rgb(76, 175, 80)' }}
              />
              <span className="flex items-center justify-center space-x-3 relative z-10">
                <Smartphone className="w-6 h-6" />
                <span>{t('download.android')}</span>
              </span>
            </button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="flex items-center space-x-3 p-4 rounded-xl backdrop-blur-sm"
                style={{ backgroundColor: 'rgba(245, 245, 245, 0.314)' }}
              >
                <div 
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: 'rgb(67, 160, 71)' }}
                />
                <span className={`font-medium text-sm ${
                  theme === 'dark' ? 'text-white' : 'text-gray-800'
                }`}>
                  {t(feature)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
