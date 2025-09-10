"use client"

import { useState, useEffect } from "react"
import { 
  CircleHelp, 
  Plus, 
  Minus 
} from "lucide-react"
import { useTheme } from "next-themes"
import { useParams } from "next/navigation"
import { Colors } from "@/constants/Colors"

export function FAQSection() {
  const { theme } = useTheme()
  const params = useParams()
  const locale = params.locale as string
  const [translations, setTranslations] = useState<any>(null)
  const [openIndex, setOpenIndex] = useState(0) // First FAQ is open by default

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
    if (!translations?.faq) return key
    
    // Handle nested keys like "faqs.0.question"
    const keys = key.split('.')
    let value = translations.faq
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        return key
      }
    }
    
    return typeof value === 'string' ? value : key
  }

  const faqs = [
    { questionKey: "faqs.0.question", answerKey: "faqs.0.answer" },
    { questionKey: "faqs.1.question", answerKey: "faqs.1.answer" },
    { questionKey: "faqs.2.question", answerKey: "faqs.2.answer" },
    { questionKey: "faqs.3.question", answerKey: "faqs.3.answer" },
    { questionKey: "faqs.4.question", answerKey: "faqs.4.answer" },
    { questionKey: "faqs.5.question", answerKey: "faqs.5.answer" },
    { questionKey: "faqs.6.question", answerKey: "faqs.6.answer" },
    { questionKey: "faqs.7.question", answerKey: "faqs.7.answer" }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

  return (
    <section id="faq" className="relative py-24 px-4 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-20 right-20 w-72 h-72 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: 'rgb(33, 150, 243)' }}
        />
        <div 
          className="absolute bottom-20 left-20 w-64 h-64 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: 'rgb(76, 175, 80)' }}
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div 
            className={`inline-flex items-center space-x-2 px-6 py-3 rounded-full mb-6 backdrop-blur-sm border ${
              theme === 'dark' 
                ? 'bg-blue-500/10 border-blue-500/20' 
                : 'bg-blue-500/10 border-blue-500/20'
            }`}
          >
            <CircleHelp className="w-4 h-4 text-blue-500" />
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
          
          <p className={`text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {t('description')}
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className={`backdrop-blur-sm border rounded-2xl overflow-hidden ${
                theme === 'dark' 
                  ? 'bg-gray-800/50 border-gray-600/30' 
                  : 'bg-white/80 border-gray-200/50'
              }`}
            >
              <button 
                className="w-full p-6 text-left flex items-center justify-between hover:bg-opacity-80 transition-all duration-300"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className={`text-lg md:text-xl font-semibold pr-4 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  {t(faq.questionKey)}
                </h3>
                <div 
                  className="flex-shrink-0 transition-transform duration-300"
                  style={{ transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0deg)' }}
                >
                  {openIndex === index ? (
                    <Minus className="w-6 h-6 text-green-500" />
                  ) : (
                    <Plus className="w-6 h-6 text-green-500" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="overflow-hidden">
                  <div 
                    className={`px-6 pb-6 border-t ${
                      theme === 'dark' 
                        ? 'border-gray-600/30' 
                        : 'border-gray-200/50'
                    }`}
                  >
                    <p className={`text-lg leading-relaxed pt-4 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {t(faq.answerKey)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Support Section */}
        <div className="text-center mt-16">
          <div 
            className={`inline-block p-8 rounded-2xl backdrop-blur-sm border ${
              theme === 'dark' 
                ? 'bg-gray-800/50 border-gray-600/30' 
                : 'bg-white/80 border-gray-200/50'
            }`}
          >
            <h3 className={`text-2xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              {t('contactTitle')}
            </h3>
            <p className={`text-lg mb-6 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {t('contactDescription')}
            </p>
            <button 
              className="px-8 py-4 rounded-2xl font-bold text-lg text-white shadow-xl hover:shadow-2xl transition-all duration-300 bg-blue-500"
            >
              {t('contactButton')}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
