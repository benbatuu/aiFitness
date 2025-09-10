"use client"

import { Button } from "@/components/ui/button"
import { 
  Sparkles, 
  Quote, 
  Star, 
  ChevronLeft, 
  ChevronRight 
} from "lucide-react"
import { useTheme } from "next-themes"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Colors } from "@/constants/Colors"

export function TestimonialsSection() {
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
    if (!translations?.testimonials) return key
    
    // Handle nested keys like "testimonial.quote"
    const keys = key.split('.')
    let value = translations.testimonials
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        return key
      }
    }
    
    return typeof value === 'string' ? value : key
  }
  const testimonial = {
    quoteKey: "testimonial.quote",
    author: {
      nameKey: "testimonial.author.name",
      titleKey: "testimonial.author.title",
      initials: "MC"
    },
    rating: 5
  }

  const stats = [
    {
      valueKey: "stats.users.value",
      labelKey: "stats.users.label",
      gradient: "linear-gradient(135deg, rgb(76, 175, 80) 0%, rgb(33, 150, 243) 100%)"
    },
    {
      valueKey: "stats.rating.value",
      labelKey: "stats.rating.label", 
      gradient: "linear-gradient(135deg, rgb(33, 150, 243) 0%, rgb(102, 187, 106) 100%)"
    },
    {
      valueKey: "stats.success.value",
      labelKey: "stats.success.label",
      gradient: "linear-gradient(135deg, rgb(102, 187, 106) 0%, rgb(255, 167, 38) 100%)"
    }
  ]

  return (
    <section id="testimonials" className="relative py-24 px-4 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: 'rgb(33, 150, 243)' }}
        />
        <div 
          className="absolute bottom-20 left-10 w-64 h-64 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: 'rgb(76, 175, 80)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className={`inline-flex items-center space-x-2 px-6 py-3 rounded-full mb-6 backdrop-blur-sm border ${
            theme === 'dark' 
              ? 'bg-blue-500/10 border-blue-500/20' 
              : 'bg-blue-500/10 border-blue-500/20'
          }`}>
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="font-semibold text-sm tracking-wide text-blue-500">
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
                backgroundImage: 'linear-gradient(135deg, rgb(33, 150, 243) 0%, rgb(76, 175, 80) 100%)'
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

        {/* Main Testimonial */}
        <div className="relative max-w-5xl mx-auto">
          <div className="relative">
            <div 
              className={`relative p-12 md:p-16 rounded-3xl shadow-2xl backdrop-blur-xl border ${
                theme === 'dark' 
                  ? 'bg-gray-800/60 border-gray-600/30' 
                  : 'bg-white/90 border-gray-200/50'
              }`}
            >
              {/* Quote Icon */}
              <div 
                className="absolute top-8 left-8 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                style={{ backgroundColor: 'rgba(33, 150, 243, 0.082)' }}
              >
                <Quote className="w-7 h-7" style={{ color: 'rgb(33, 150, 243)' }} />
              </div>

              <div className="text-center pt-8">
                {/* Star Rating */}
                <div className="flex justify-center mb-8">
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star 
                      key={index}
                      className="w-7 h-7 fill-current text-yellow-400 mx-1" 
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className={`text-2xl md:text-3xl leading-relaxed mb-12 italic font-medium ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  "{t(testimonial.quoteKey)}"
                </p>

                {/* Author */}
                <div className="flex items-center justify-center space-x-6">
                  <div 
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg"
                    style={{ backgroundColor: 'rgb(33, 150, 243)' }}
                  >
                    {testimonial.author.initials}
                  </div>
                  <div className="text-left">
                    <h4 className={`font-bold text-2xl mb-1 ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {t(testimonial.author.nameKey)}
                    </h4>
                    <p className={`text-lg ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {t(testimonial.author.titleKey)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div 
                className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 blur-2xl"
                style={{ backgroundColor: 'rgb(33, 150, 243)' }}
              />
              <div 
                className="absolute bottom-0 left-0 w-24 h-24 rounded-full opacity-10 blur-2xl"
                style={{ backgroundColor: 'rgb(33, 150, 243)' }}
              />
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center mt-12 space-x-6">
            <button 
              className={`p-4 rounded-2xl shadow-xl backdrop-blur-sm border transition-all duration-300 hover:scale-105 ${
                theme === 'dark' 
                  ? 'bg-gray-800/50 border-gray-600/30' 
                  : 'bg-white/80 border-gray-200/50'
              }`}
            >
              <ChevronLeft className="w-6 h-6" style={{ color: 'rgb(76, 175, 80)' }} />
            </button>
            
            <div className="flex space-x-3">
              <button 
                className="w-4 h-4 rounded-full transition-all duration-300 opacity-50 hover:opacity-80"
                style={{ backgroundColor: 'rgb(189, 189, 189)' }}
              />
              <button 
                className="w-4 h-4 rounded-full transition-all duration-300 scale-125"
                style={{ backgroundColor: 'rgb(33, 150, 243)' }}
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
              className={`p-4 rounded-2xl shadow-xl backdrop-blur-sm border transition-all duration-300 hover:scale-105 ${
                theme === 'dark' 
                  ? 'bg-gray-800/50 border-gray-600/30' 
                  : 'bg-white/80 border-gray-200/50'
              }`}
            >
              <ChevronRight className="w-6 h-6" style={{ color: 'rgb(76, 175, 80)' }} />
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div 
          className={`grid md:grid-cols-3 gap-12 mt-20 pt-16 border-t ${
            theme === 'dark' 
              ? 'border-gray-600/30' 
              : 'border-gray-200/50'
          }`}
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div 
                className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r bg-clip-text text-transparent"
                style={{ backgroundImage: stat.gradient }}
              >
                {t(stat.valueKey)}
              </div>
              <p className={`text-xl font-semibold ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {t(stat.labelKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
