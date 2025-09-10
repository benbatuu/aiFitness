"use client"

import { Button } from "@/components/ui/button"
import { 
  Crown, 
  Zap, 
  Star, 
  Sparkles, 
  Check 
} from "lucide-react"
import { useTheme } from "next-themes"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Colors } from "@/constants/Colors"

export function PricingSection() {
  const { theme } = useTheme()
  const params = useParams()
  const locale = params.locale as string
  const [translations, setTranslations] = useState<any>(null)
  const [isAnnual, setIsAnnual] = useState(true)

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
    if (!translations?.pricing) return key
    
    // Handle nested keys like "plans.free.name"
    const keys = key.split('.')
    let value = translations.pricing
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        return key
      }
    }
    
    return typeof value === 'string' ? value : key
  }
  const plans = [
    {
      nameKey: "plans.free.name",
      descriptionKey: "plans.free.description",
      priceKey: "plans.free.price",
      periodKey: "plans.free.period",
      icon: Zap,
      iconColor: "rgb(189, 189, 189)",
      iconBg: "rgba(189, 189, 189, 0.082)",
      buttonTextKey: "plans.free.buttonText",
      buttonBg: "rgb(189, 189, 189)",
      featuresKey: "plans.free.features",
      isPopular: false,
      originalPriceKey: null,
      savingsKey: null
    },
    {
      nameKey: "plans.pro.name",
      descriptionKey: "plans.pro.description",
      priceKey: "plans.pro.price",
      periodKey: "plans.pro.period",
      icon: Crown,
      iconColor: "rgb(76, 175, 80)",
      iconBg: "rgba(76, 175, 80, 0.082)",
      buttonTextKey: "plans.pro.buttonText",
      buttonBg: "rgb(76, 175, 80)",
      featuresKey: "plans.pro.features",
      isPopular: true,
      originalPriceKey: "plans.pro.originalPrice",
      savingsKey: "plans.pro.savings"
    },
    {
      nameKey: "plans.elite.name",
      descriptionKey: "plans.elite.description",
      priceKey: "plans.elite.price",
      periodKey: "plans.elite.period",
      icon: Sparkles,
      iconColor: "rgb(255, 167, 38)",
      iconBg: "rgba(255, 167, 38, 0.082)",
      buttonTextKey: "plans.elite.buttonText",
      buttonBg: "rgb(255, 167, 38)",
      featuresKey: "plans.elite.features",
      isPopular: false,
      originalPriceKey: "plans.elite.originalPrice",
      savingsKey: "plans.elite.savings"
    }
  ]

  return (
    <section id="pricing" className="relative py-24 px-4 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: 'rgb(76, 175, 80)' }}
        />
        <div 
          className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: 'rgb(255, 167, 38)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className={`inline-flex items-center space-x-2 px-6 py-3 rounded-full mb-6 backdrop-blur-sm border ${
            theme === 'dark' 
              ? 'bg-green-500/10 border-green-500/20' 
              : 'bg-green-500/10 border-green-500/20'
          }`}>
            <Crown className="w-4 h-4 text-green-500" />
            <span className="font-semibold text-sm tracking-wide text-green-500">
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
                backgroundImage: 'linear-gradient(135deg, rgb(76, 175, 80) 0%, rgb(255, 167, 38) 100%)'
              }}
            >
              {t('title')}
            </span>
          </h2>
          
          <p className={`text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed mb-12 ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {t('description')}
          </p>

          {/* Billing Toggle */}
          <div 
            className={`inline-flex items-center p-2 rounded-2xl backdrop-blur-sm border ${
              theme === 'dark' 
                ? 'bg-gray-800/50 border-gray-600/30' 
                : 'bg-white/80 border-gray-200/50'
            }`}
          >
            <button 
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                !isAnnual 
                  ? 'bg-green-500 text-white shadow-lg' 
                  : (theme === 'dark' ? 'text-white' : 'text-gray-900')
              }`}
              style={{ backgroundColor: !isAnnual ? 'rgb(76, 175, 80)' : 'transparent' }}
            >
              {t('monthly')}
            </button>
            <button 
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 relative ${
                isAnnual 
                  ? 'bg-green-500 text-white shadow-lg' 
                  : (theme === 'dark' ? 'text-white' : 'text-gray-900')
              }`}
              style={{ backgroundColor: isAnnual ? 'rgb(76, 175, 80)' : 'transparent' }}
            >
              {t('annual')}
              {isAnnual && (
                <span 
                  className="absolute -top-2 -right-2 px-2 py-1 text-xs font-bold rounded-full bg-green-400 text-white"
                >
                  {t('save40')}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon
            return (
              <div 
                key={index}
                className={`relative p-8 rounded-3xl backdrop-blur-sm border transition-all duration-500 shadow-xl ${
                  plan.isPopular ? 'scale-105 shadow-2xl' : ''
                } ${
                  theme === 'dark' 
                    ? 'bg-gray-800/60' 
                    : 'bg-white/90'
                }`}
                style={{ 
                  borderColor: plan.isPopular ? 'rgb(76, 175, 80)' : (theme === 'dark' ? 'rgba(51, 51, 51, 0.314)' : 'rgba(200, 200, 200, 0.314)')
                }}
              >
                {/* Popular Badge */}
                {plan.isPopular && (
                  <div 
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 rounded-full text-white font-bold text-sm shadow-lg bg-green-500"
                  >
                    <Star className="w-4 h-4 inline mr-2" />
                    {t('mostPopular')}
                  </div>
                )}

                {/* Header */}
                <div className="text-center mb-8">
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                    style={{ backgroundColor: plan.iconBg }}
                  >
                    <IconComponent 
                      className="w-8 h-8" 
                      style={{ color: plan.iconColor }} 
                    />
                  </div>
                  
                  <h3 className={`text-2xl font-bold mb-2 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {t(plan.nameKey)}
                  </h3>
                  
                  <p className={`text-lg mb-6 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {t(plan.descriptionKey)}
                  </p>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline justify-center">
                      <span 
                        className="text-5xl font-bold"
                        style={{ color: plan.iconColor }}
                      >
                        {isAnnual ? t(plan.priceKey) : t(plan.priceKey)}
                      </span>
                      <span className={`text-lg ml-2 ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {t(plan.periodKey)}
                      </span>
                    </div>
                    
                    {plan.originalPriceKey && isAnnual && (
                      <p className={`text-sm mt-2 ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        <span className="line-through">{t(plan.originalPriceKey)}</span>
                        <span 
                          className="ml-2 font-semibold text-green-500"
                        >
                          {t(plan.savingsKey)}
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {(t(plan.featuresKey) || '').split(',').filter(f => f.trim()).map((feature: string, featureIndex: number) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <div 
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: plan.iconColor }}
                      >
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className={`text-sm font-medium ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        {feature.trim()}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Button */}
                <button 
                  className="w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl text-white"
                  style={{ backgroundColor: plan.buttonBg }}
                >
                  {t(plan.buttonTextKey)}
                </button>
              </div>
            )
          })}
        </div>

        {/* Bottom Section */}
        <div className="text-center space-y-6">
          <div 
            className={`inline-flex items-center space-x-2 px-6 py-3 rounded-full backdrop-blur-sm border ${
              theme === 'dark' 
                ? 'bg-green-500/10 border-green-500/20' 
                : 'bg-green-500/10 border-green-500/20'
            }`}
          >
            <Check className="w-4 h-4 text-green-500" />
            <span className="font-semibold text-green-500">
              {t('guarantee')}
            </span>
          </div>
          
          <blockquote className={`text-xl italic max-w-2xl mx-auto ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            "{t('testimonial')}"
          </blockquote>
        </div>
      </div>
    </section>
  )
}