"use client"

import { Button } from "@/components/ui/button"
import { 
  Sparkles, 
  Camera, 
  Brain, 
  Target 
} from "lucide-react"
import { useTheme } from "next-themes"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Colors } from "@/constants/Colors"

export function HowItWorksSection() {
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
    if (!translations?.howItWorks) return key
    
    // Handle nested keys like "step1.title"
    const keys = key.split('.')
    let value = translations.howItWorks
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        return key
      }
    }
    
    return typeof value === 'string' ? value : key
  }
  const steps = [
    {
      number: "01",
      icon: Camera,
      titleKey: "step1.title",
      descriptionKey: "step1.description",
      featuresKey: "step1.features",
      progress: 33.3333,
      stepTextKey: "step1.stepText"
    },
    {
      number: "02", 
      icon: Brain,
      titleKey: "step2.title",
      descriptionKey: "step2.description",
      featuresKey: "step2.features",
      progress: 0,
      stepTextKey: "step2.stepText"
    },
    {
      number: "03",
      icon: Target, 
      titleKey: "step3.title",
      descriptionKey: "step3.description",
      featuresKey: "step3.features",
      progress: 0,
      stepTextKey: "step3.stepText"
    }
  ]

  return (
    <section id="how-it-works" className="relative py-24 px-4 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: 'rgb(102, 187, 106)' }}
        />
        <div 
          className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: 'rgb(255, 167, 38)' }}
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
          
          <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            <span className="block">{t('title')}</span>
            <span 
              className="block bg-gradient-to-r bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, rgb(102, 187, 106) 0%, rgb(76, 175, 80) 100%)'
              }}
            >
              {t('subtitle')}
            </span>
          </h2>
          
          <p className={`text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {t('description')}
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-24">
          {steps.map((step, index) => {
            const IconComponent = step.icon
            const isEven = index % 2 === 1
            
            return (
              <div key={index} className={`grid lg:grid-cols-2 gap-16 items-center ${isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Content */}
                <div className={isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center space-x-4 mb-6">
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl"
                      style={{ backgroundColor: 'rgba(76, 175, 80, 0.082)' }}
                    >
                      <IconComponent 
                        className="w-8 h-8" 
                        style={{ color: 'rgb(76, 175, 80)' }} 
                      />
                    </div>
                    <div 
                      className="text-6xl font-bold opacity-20"
                      style={{ color: 'rgb(76, 175, 80)' }}
                    >
                      {step.number}
                    </div>
                  </div>
                  
                  <h3 className={`text-3xl md:text-4xl font-bold mb-6 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {t(step.titleKey)}
                  </h3>
                  
                  <p className={`text-xl leading-relaxed mb-8 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {t(step.descriptionKey)}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {(t(step.featuresKey) || '').split(',').filter(f => f.trim()).map((feature: string, featureIndex: number) => (
                      <div 
                        key={featureIndex}
                        className={`flex items-center space-x-3 p-3 rounded-xl backdrop-blur-sm ${
                          theme === 'dark' 
                            ? 'bg-gray-800/50' 
                            : 'bg-white/80'
                        }`}
                      >
                        <div 
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: 'rgb(76, 175, 80)' }}
                        />
                        <span className={`font-medium text-sm ${
                          theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visual Card */}
                <div className={`relative ${isEven ? 'lg:col-start-1' : ''}`}>
                  <div className="relative max-w-md mx-auto">
                    {/* Background Circle */}
                    <div 
                      className="absolute inset-0 rounded-full opacity-10"
                      style={{ backgroundColor: 'rgb(76, 175, 80)' }}
                    />
                    
                    {/* Main Card */}
                    <div 
                      className={`relative z-10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border ${
                        theme === 'dark' 
                          ? 'bg-gray-800/50 border-gray-600/30' 
                          : 'bg-white/80 border-gray-200/50'
                      }`}
                    >
                      <div 
                        className="aspect-square rounded-2xl p-8 flex flex-col items-center justify-center text-center"
                        style={{ backgroundColor: 'rgba(76, 175, 80, 0.063)' }}
                      >
                        {/* Icon */}
                        <div 
                          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                          style={{ backgroundColor: 'rgb(76, 175, 80)' }}
                        >
                          <IconComponent className="w-10 h-10 text-white" />
                        </div>
                        
                        {/* Title */}
                        <h4 className={`text-2xl font-bold mb-4 ${
                          theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}>
                          {t(step.titleKey)}
                        </h4>
                        
                        {/* Progress Bar */}
                        <div className={`w-full rounded-full h-2 mb-4 ${
                          theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                        }`}>
                          <div 
                            className="h-2 rounded-full transition-all duration-1000"
                            style={{ 
                              backgroundColor: 'rgb(76, 175, 80)',
                              width: `${step.progress}%`
                            }}
                          />
                        </div>
                        
                        {/* Step Text */}
                        <span className={`text-sm font-medium ${
                          theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                        }`}>
                          {t(step.stepTextKey)}
                        </span>
                      </div>
                    </div>
                    
                    {/* Decorative Elements */}
                    <div 
                      className="absolute -top-4 -right-4 w-8 h-8 rounded-full shadow-lg"
                      style={{ backgroundColor: 'rgb(33, 150, 243)' }}
                    />
                    <div 
                      className="absolute -bottom-4 -left-4 w-6 h-6 rounded-full shadow-lg"
                      style={{ backgroundColor: 'rgb(102, 187, 106)' }}
                    />
                  </div>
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
            <span className="relative z-10">{t('cta') || 'Start Your Transformation'}</span>
          </Button>
        </div>
      </div>
    </section>
  )
}
