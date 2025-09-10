"use client"

import { Button } from "@/components/ui/button"
import { 
  Sparkles, 
  Brain, 
  Target, 
  TrendingUp, 
  Users, 
  Zap, 
  Shield, 
  Clock, 
  Award 
} from "lucide-react"
import { useTheme } from "next-themes"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Colors } from "@/constants/Colors"

export function FeaturesSection() {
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
    if (!translations?.features) return key
    
    // Handle nested keys like "personalized.title"
    const keys = key.split('.')
    let value = translations.features
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        return key
      }
    }
    
    return typeof value === 'string' ? value : key
  }
  const features = [
    {
      icon: Brain,
      titleKey: "personalized.title",
      descriptionKey: "personalized.description",
      gradient: "linear-gradient(135deg, rgb(76, 175, 80) 0%, rgb(76, 175, 80) 100%)",
      iconBg: "rgba(76, 175, 80, 0.082)",
      iconColor: "rgb(76, 175, 80)",
      borderGradient: "linear-gradient(135deg, rgba(76, 175, 80, 0.125) 0%, transparent 50%, rgba(76, 175, 80, 0.125) 100%)"
    },
    {
      icon: Target,
      titleKey: "formAnalysis.title",
      descriptionKey: "formAnalysis.description",
      gradient: "linear-gradient(135deg, rgb(33, 150, 243) 0%, rgb(76, 175, 80) 100%)",
      iconBg: "rgba(33, 150, 243, 0.082)",
      iconColor: "rgb(33, 150, 243)",
      borderGradient: "linear-gradient(135deg, rgba(33, 150, 243, 0.125) 0%, transparent 50%, rgba(33, 150, 243, 0.125) 100%)"
    },
    {
      icon: TrendingUp,
      titleKey: "progress.title",
      descriptionKey: "progress.description",
      gradient: "linear-gradient(135deg, rgb(102, 187, 106) 0%, rgb(76, 175, 80) 100%)",
      iconBg: "rgba(102, 187, 106, 0.082)",
      iconColor: "rgb(102, 187, 106)",
      borderGradient: "linear-gradient(135deg, rgba(102, 187, 106, 0.125) 0%, transparent 50%, rgba(102, 187, 106, 0.125) 100%)"
    },
    {
      icon: Users,
      titleKey: "community.title",
      descriptionKey: "community.description",
      gradient: "linear-gradient(135deg, rgb(255, 167, 38) 0%, rgb(76, 175, 80) 100%)",
      iconBg: "rgba(255, 167, 38, 0.082)",
      iconColor: "rgb(255, 167, 38)",
      borderGradient: "linear-gradient(135deg, rgba(255, 167, 38, 0.125) 0%, transparent 50%, rgba(255, 167, 38, 0.125) 100%)"
    },
    {
      icon: Zap,
      titleKey: "mobile.title",
      descriptionKey: "mobile.description",
      gradient: "linear-gradient(135deg, rgb(76, 175, 80) 0%, rgb(76, 175, 80) 100%)",
      iconBg: "rgba(76, 175, 80, 0.082)",
      iconColor: "rgb(76, 175, 80)",
      borderGradient: "linear-gradient(135deg, rgba(76, 175, 80, 0.125) 0%, transparent 50%, rgba(76, 175, 80, 0.125) 100%)"
    },
    {
      icon: Shield,
      titleKey: "nutrition.title",
      descriptionKey: "nutrition.description",
      gradient: "linear-gradient(135deg, rgb(33, 150, 243) 0%, rgb(76, 175, 80) 100%)",
      iconBg: "rgba(33, 150, 243, 0.082)",
      iconColor: "rgb(33, 150, 243)",
      borderGradient: "linear-gradient(135deg, rgba(33, 150, 243, 0.125) 0%, transparent 50%, rgba(33, 150, 243, 0.125) 100%)"
    },
    {
      icon: Clock,
      titleKey: "availability.title",
      descriptionKey: "availability.description",
      gradient: "linear-gradient(135deg, rgb(102, 187, 106) 0%, rgb(76, 175, 80) 100%)",
      iconBg: "rgba(102, 187, 106, 0.082)",
      iconColor: "rgb(102, 187, 106)",
      borderGradient: "linear-gradient(135deg, rgba(102, 187, 106, 0.125) 0%, transparent 50%, rgba(102, 187, 106, 0.125) 100%)"
    },
    {
      icon: Award,
      titleKey: "achievements.title",
      descriptionKey: "achievements.description",
      gradient: "linear-gradient(135deg, rgb(255, 167, 38) 0%, rgb(76, 175, 80) 100%)",
      iconBg: "rgba(255, 167, 38, 0.082)",
      iconColor: "rgb(255, 167, 38)",
      borderGradient: "linear-gradient(135deg, rgba(255, 167, 38, 0.125) 0%, transparent 50%, rgba(255, 167, 38, 0.125) 100%)"
    }
  ]

  return (
    <section id="features" className="relative py-24 px-4 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: 'rgb(76, 175, 80)' }}
        />
        <div 
          className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: 'rgb(33, 150, 243)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className={`inline-flex items-center space-x-2 px-6 py-3 rounded-full mb-6 backdrop-blur-sm border ${
            theme === 'dark' 
              ? 'bg-green-500/10 border-green-500/20' 
              : 'bg-green-500/10 border-green-500/20'
          }`}>
            <Sparkles className="w-4 h-4 text-green-500" />
            <span className="font-semibold text-sm tracking-wide text-green-500">
              {t('title').toUpperCase()}
            </span>
          </div>
          
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight"
            style={{ color: Colors[theme as keyof typeof Colors]?.text || Colors.light.text }}
          >
            <span className="block">{t('title')}</span>
            <span 
              className="block bg-gradient-to-r bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, rgb(76, 175, 80) 0%, rgb(33, 150, 243) 100%)'
              }}
            >
              {t('subtitle')}
            </span>
          </h2>
          
          <p className={`text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {t('subtitle')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div key={index} className="group relative">
                <div 
                  className="relative p-8 rounded-3xl shadow-xl border backdrop-blur-sm transition-all duration-500 group-hover:shadow-2xl h-full"
                  style={{ 
                    backgroundColor: Colors[theme as keyof typeof Colors]?.card || Colors.light.card,
                    borderColor: Colors[theme as keyof typeof Colors]?.border || Colors.light.border
                  }}
                >
                  {/* Hover Background */}
                  <div 
                    className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-500"
                    style={{ background: feature.gradient }}
                  />
                  
                  {/* Icon */}
                  <div 
                    className="relative w-16 h-16 rounded-2xl mb-6 flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: feature.iconBg }}
                  >
                    <div 
                      className="absolute inset-0 rounded-2xl opacity-20"
                      style={{ backgroundColor: feature.iconColor }}
                    />
                    <IconComponent 
                      className="w-7 h-7" 
                      style={{ color: feature.iconColor }} 
                    />
                  </div>
                  
                  {/* Content */}
                  <h3 
                    className="text-xl font-bold mb-4 group-hover:text-opacity-90 transition-all duration-300"
                    style={{ color: Colors[theme as keyof typeof Colors]?.text || Colors.light.text }}
                  >
                    {t(feature.titleKey)}
                  </h3>
                  <p className={`leading-relaxed text-base ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {t(feature.descriptionKey)}
                  </p>
                  
                  {/* Border Gradient */}
                  <div 
                    className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ 
                      background: feature.borderGradient,
                      padding: '2px'
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-20">
          <Button 
            className="group relative px-12 py-6 rounded-2xl font-bold text-lg text-white shadow-2xl overflow-hidden bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10">{t('cta') || 'Explore All Features'}</span>
          </Button>
        </div>
      </div>
    </section>
  )
}