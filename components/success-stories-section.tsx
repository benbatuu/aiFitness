"use client"

import { Button } from "@/components/ui/button"
import { 
  Award, 
  TrendingUp, 
  ChevronLeft, 
  ChevronRight 
} from "lucide-react"
import { useTheme } from "next-themes"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Colors } from "@/constants/Colors"

export function SuccessStoriesSection() {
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
    if (!translations?.successStories) return key
    
    // Handle nested keys like "story.name"
    const keys = key.split('.')
    let value = translations.successStories
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        return key
      }
    }
    
    return typeof value === 'string' ? value : key
  }
  const successStory = {
    nameKey: "story.name",
    titleKey: "story.title",
    initials: "JM",
    stats: [
      { valueKey: "story.stats.weight.value", labelKey: "story.stats.weight.label" },
      { valueKey: "story.stats.muscle.value", labelKey: "story.stats.muscle.label" },
      { valueKey: "story.stats.duration.value", labelKey: "story.stats.duration.label" }
    ],
    quoteKey: "story.quote",
    achievementsKey: "story.achievements"
  }

  return (
    <section id="success-stories" className="relative py-24 px-4 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-20 left-10 w-96 h-96 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: 'rgb(255, 167, 38)' }}
        />
        <div 
          className="absolute bottom-20 right-10 w-80 h-80 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: 'rgb(102, 187, 106)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className={`inline-flex items-center space-x-2 px-6 py-3 rounded-full mb-6 backdrop-blur-sm border ${
            theme === 'dark' 
              ? 'bg-orange-500/10 border-orange-500/20' 
              : 'bg-orange-500/10 border-orange-500/20'
          }`}>
            <Award className="w-4 h-4 text-orange-500" />
            <span className="font-semibold text-sm tracking-wide text-orange-500">
              {t('title').toUpperCase()}
            </span>
          </div>
          
          <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            <span className="block">{t('subtitle')}</span>
            <span 
              className="block bg-gradient-to-r bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, rgb(255, 167, 38) 0%, rgb(102, 187, 106) 100%)'
              }}
            >
              {t('title')}
            </span>
          </h2>
          
          <p className={`text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {t('description')}
          </p>
        </div>

        {/* Success Story Content */}
        <div className="relative max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Story Details */}
            <div>
              {/* Profile */}
              <div className="flex items-center space-x-4 mb-6">
                <div 
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-xl"
                  style={{ backgroundColor: 'rgb(76, 175, 80)' }}
                >
                  {successStory.initials}
                </div>
                <div>
                  <h3 className={`text-2xl font-bold ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {t(successStory.nameKey)}
                  </h3>
                  <p className={`text-lg ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {t(successStory.titleKey)}
                  </p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {successStory.stats.map((stat, index) => (
                  <div 
                    key={index}
                    className={`text-center p-4 rounded-xl backdrop-blur-sm ${
                      theme === 'dark' 
                        ? 'bg-gray-800/50' 
                        : 'bg-white/80'
                    }`}
                  >
                    <div 
                      className="text-2xl font-bold mb-1"
                      style={{ color: 'rgb(76, 175, 80)' }}
                    >
                      {t(stat.valueKey)}
                    </div>
                    <div className={`text-sm font-medium ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {t(stat.labelKey)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quote */}
              <blockquote 
                className={`text-xl md:text-2xl italic leading-relaxed mb-8 p-6 rounded-2xl backdrop-blur-sm border-l-4 ${
                  theme === 'dark' 
                    ? 'bg-gray-800/50 border-green-500 text-white' 
                    : 'bg-white/80 border-green-500 text-gray-900'
                }`}
              >
                "{t(successStory.quoteKey)}"
              </blockquote>

              {/* Achievements */}
              <div className="space-y-3">
                <h4 className={`font-bold text-lg mb-4 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  {t('achievementsTitle')}:
                </h4>
                {(t(successStory.achievementsKey) || '').split(',').filter(a => a.trim()).map((achievement: string, index: number) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: 'rgb(76, 175, 80)' }}
                    />
                    <span className={`font-medium ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {achievement.trim()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Before/After Comparison */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                {/* Before */}
                <div 
                  className={`p-6 rounded-2xl backdrop-blur-sm border text-center ${
                    theme === 'dark' 
                      ? 'bg-gray-800/50 border-gray-600/30' 
                      : 'bg-white/80 border-gray-200/50'
                  }`}
                >
                  <h4 className={`font-bold text-lg mb-4 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>{t('before')}</h4>
                  <div className="w-24 h-24 rounded-full bg-gray-300 mx-auto mb-4 flex items-center justify-center">
                    <TrendingUp className="w-8 h-8 text-gray-500 rotate-180" />
                  </div>
                  <p className={`text-sm ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {t('beforeDescription')}
                  </p>
                </div>

                {/* After */}
                <div 
                  className={`p-6 rounded-2xl backdrop-blur-sm border text-center ${
                    theme === 'dark' 
                      ? 'bg-green-500/10 border-green-500/20' 
                      : 'bg-green-500/10 border-green-500/20'
                  }`}
                >
                  <h4 className={`font-bold text-lg mb-4 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>{t('after')}</h4>
                  <div 
                    className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center"
                    style={{ backgroundColor: 'rgb(76, 175, 80)' }}
                  >
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <p className={`text-sm font-medium ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {t('afterDescription')}
                  </p>
                </div>
              </div>

              {/* Center Arrow */}
              <div 
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center shadow-xl"
                style={{ backgroundColor: 'rgb(76, 175, 80)' }}
              >
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center mt-12 space-x-6">
            <button 
              className="p-4 rounded-2xl shadow-xl backdrop-blur-sm border transition-all duration-300 hover:scale-105"
              style={{ 
                backgroundColor: 'rgba(30, 30, 30, 0.5)', 
                borderColor: 'rgba(51, 51, 51, 0.314)' 
              }}
            >
              <ChevronLeft className="w-6 h-6" style={{ color: 'rgb(76, 175, 80)' }} />
            </button>
            
            <div className="flex space-x-3">
              <button 
                className="w-4 h-4 rounded-full transition-all duration-300 scale-125"
                style={{ backgroundColor: 'rgb(76, 175, 80)' }}
              />
              <button 
                className="w-4 h-4 rounded-full transition-all duration-300 opacity-50 hover:opacity-80"
                style={{ backgroundColor: 'rgb(189, 189, 189)' }}
              />
              <button 
                className="w-4 h-4 rounded-full transition-all duration-300 opacity-50 hover:opacity-80"
                style={{ backgroundColor: 'rgb(189, 189, 189)' }}
              />
              <button 
                className="w-4 h-4 rounded-full transition-all duration-300 opacity-50 hover:opacity-80"
                style={{ backgroundColor: 'rgb(189, 189, 189)' }}
              />
            </div>
            
            <button 
              className="p-4 rounded-2xl shadow-xl backdrop-blur-sm border transition-all duration-300 hover:scale-105"
              style={{ 
                backgroundColor: 'rgba(30, 30, 30, 0.5)', 
                borderColor: 'rgba(51, 51, 51, 0.314)' 
              }}
            >
              <ChevronRight className="w-6 h-6" style={{ color: 'rgb(76, 175, 80)' }} />
            </button>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-20">
          <Button 
            className="group relative px-12 py-6 rounded-2xl font-bold text-lg text-white shadow-2xl overflow-hidden bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10">{t('cta') || 'Start Your Success Story'}</span>
          </Button>
        </div>
      </div>
    </section>
  )
}
