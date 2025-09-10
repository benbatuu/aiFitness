"use client"

import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Play, Download, Zap, Star, TrendingUp, Users } from "lucide-react"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Colors } from "@/constants/Colors"

export function HeroSectionNew() {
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
    if (!translations?.hero) return key
    return translations.hero[key] || key
  }

  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden min-h-screen flex items-center">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            background: `
              radial-gradient(circle at 30% 20%, rgb(76, 175, 80) 0%, transparent 50%),
              radial-gradient(circle at 70% 80%, rgb(33, 150, 243) 0%, transparent 50%),
              radial-gradient(circle, rgb(102, 187, 106) 0%, transparent 50%)
            `
          }}
        />
        
        {/* Floating Particles */}
        <div className="absolute top-20 left-10 w-4 h-4 rounded-full opacity-30 bg-green-500 animate-pulse" />
        <div className="absolute top-40 right-20 w-6 h-6 rounded-full opacity-20 bg-blue-500 animate-pulse" />
        <div className="absolute bottom-40 left-1/4 w-3 h-3 rounded-full opacity-25 bg-green-400 animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* AI-Powered Badge */}
            <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-full mb-8 backdrop-blur-sm border shadow-lg bg-green-500/10 border-green-500/20">
              <Zap className="w-4 h-4 text-green-500" />
              <span className="font-semibold text-sm tracking-wide text-green-500">
                {t('badge')}
              </span>
            </div>

            {/* Main Heading */}
            <h1 
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight"
              style={{ color: Colors[theme as keyof typeof Colors]?.text || Colors.light.text }}
            >
              <span className="block">{t('titleLine1')}</span>
              <span 
                className="block bg-gradient-to-r bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(135deg, rgb(76, 175, 80) 0%, rgb(33, 150, 243) 50%, rgb(102, 187, 106) 100%)'
                }}
              >
                {t('titleLine2')}
              </span>
              <span className="block">{t('titleLine3')}</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed">
              {t('subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 mb-12">
              <Button 
                className="group relative px-10 py-5 rounded-2xl font-bold text-lg shadow-xl overflow-hidden min-w-[200px] bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-white" />
                <span className="flex items-center justify-center space-x-3 relative z-10">
                  <Download className="w-5 h-5" />
                  <span>{t('cta')}</span>
                </span>
              </Button>
              
              <Button 
                variant="outline" 
                className="group relative px-10 py-5 rounded-2xl font-bold text-lg border-2 shadow-xl overflow-hidden min-w-[200px] backdrop-blur-sm text-foreground border-green-500 bg-background/30 hover:bg-green-500/10"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-green-500" />
                <span className="flex items-center justify-center space-x-3 relative z-10">
                  <Play className="w-5 h-5" />
                  <span>{t('ctaSecondary')}</span>
                </span>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 justify-center lg:justify-start">
              <div className="flex items-center space-x-3">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-yellow-400" />
                  ))}
                </div>
                <span className="font-semibold text-muted-foreground">{t('rating')}</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="font-semibold text-muted-foreground">{t('downloads')}</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <Users className="w-4 h-4 text-blue-500" />
                <span className="font-semibold text-muted-foreground">{t('users')}</span>
              </div>
            </div>
          </div>

          {/* Right Content - Mobile Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Floating Icons */}
            <div className="absolute -top-6 -left-6 w-12 h-12 rounded-full flex items-center justify-center shadow-2xl backdrop-blur-sm bg-green-500/10 border border-green-500/20">
              <Zap className="w-5 h-5 text-green-500" />
            </div>
            
            <div className="absolute -bottom-6 -right-6 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl backdrop-blur-sm bg-blue-500/10 border border-blue-500/20">
              <TrendingUp className="w-5 h-5 text-blue-500" />
            </div>

            {/* Mobile Phone Mockup */}
            <div className={`relative z-10 backdrop-blur-xl rounded-[3rem] p-4 shadow-2xl border ${
              theme === 'dark' 
                ? 'bg-gray-800/50 border-gray-600/30' 
                : 'bg-white/80 border-gray-200/50'
            }`}>
              <div className={`bg-gradient-to-br rounded-[2.5rem] p-2 shadow-inner ${
                theme === 'dark' 
                  ? 'from-gray-900 to-gray-800' 
                  : 'from-gray-100 to-gray-200'
              }`}>
                {/* Status Bar */}
                <div className="flex items-center justify-between px-6 py-3 text-sm">
                  <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>9:41</span>
                  <div className="flex items-center space-x-1">
                    <div className={`w-4 h-2 rounded-sm opacity-60 ${theme === 'dark' ? 'bg-white' : 'bg-gray-900'}`} />
                    <div className={`w-6 h-3 border rounded-sm opacity-60 ${theme === 'dark' ? 'border-white' : 'border-gray-900'}`}>
                      <div className={`w-4 h-1.5 rounded-sm m-0.5 ${theme === 'dark' ? 'bg-white' : 'bg-gray-900'}`} />
                    </div>
                  </div>
                </div>

                {/* App Content */}
                <div className="px-6 py-8 space-y-6">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        {t('mockupGreeting')}
                      </h3>
                      <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                        {t('mockupSubtitle')}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-full flex items-center justify-center bg-green-500">
                      <span className="text-white font-bold">AI</span>
                    </div>
                  </div>

                  {/* Progress Card */}
                  <div className="rounded-2xl p-6 bg-green-500/10">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        {t('mockupProgress')}
                      </span>
                      <span className="text-green-400 text-sm font-bold">85%</span>
                    </div>
                    <div className={`w-full rounded-full h-3 mb-4 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-300'}`}>
                      <div className="h-3 rounded-full bg-green-500 w-[85%]" />
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className={`font-bold text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                          2.5k
                        </div>
                        <div className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {t('mockupCalories')}
                        </div>
                      </div>
                      <div>
                        <div className={`font-bold text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                          45m
                        </div>
                        <div className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {t('mockupWorkout')}
                        </div>
                      </div>
                      <div>
                        <div className={`font-bold text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                          12k
                        </div>
                        <div className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {t('mockupSteps')}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-4">
                    <button className="p-4 rounded-xl text-white font-semibold text-left bg-blue-500 hover:bg-blue-600 transition-colors">
                      <div className="text-sm opacity-80 mb-1">{t('mockupQuickStart')}</div>
                      <div>{t('mockupWorkoutBtn')}</div>
                    </button>
                    <button className={`p-4 rounded-xl font-semibold text-left transition-colors ${
                      theme === 'dark' 
                        ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                    }`}>
                      <div className="text-sm opacity-80 mb-1">{t('mockupAICoach')}</div>
                      <div>{t('mockupChat')}</div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

