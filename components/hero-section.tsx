"use client"

import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { Play, Download, Zap, Star, TrendingUp, Users } from "lucide-react"

export function HeroSection() {
  const t = useTranslations('hero')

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
        <div className="absolute top-40 right-20 w-6 h-6 rounded-full opacity-20 bg-blue-500 animate-bounce" />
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
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight text-white">
              <span className="block">Your AI-Powered</span>
              <span 
                className="block bg-gradient-to-r bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(135deg, rgb(76, 175, 80) 0%, rgb(33, 150, 243) 50%, rgb(102, 187, 106) 100%)'
                }}
              >
                Personal Fitness
              </span>
              <span className="block">Coach</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0 text-gray-300">
              {t('subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start mb-12">
              <Button className="group relative px-10 py-5 rounded-2xl font-bold text-lg text-white shadow-2xl overflow-hidden min-w-[200px] bg-green-500 hover:bg-green-600">
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="flex items-center justify-center space-x-3 relative z-10">
                  <Download className="w-5 h-5" />
                  <span>{t('cta')}</span>
                </span>
              </Button>
              
              <Button 
                variant="outline" 
                className="group relative px-10 py-5 rounded-2xl font-bold text-lg border-2 shadow-xl overflow-hidden min-w-[200px] backdrop-blur-sm text-white border-green-500 bg-gray-800/30 hover:bg-green-500/10"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-green-500" />
                <span className="flex items-center justify-center space-x-3 relative z-10">
                  <Play className="w-5 h-5" />
                  <span>{t('ctaSecondary')}</span>
                </span>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-6 sm:space-y-0 sm:space-x-12">
              <div className="flex items-center space-x-3">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-yellow-400" />
                  ))}
                </div>
                <span className="font-semibold text-gray-300">{t('rating')}</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="font-semibold text-gray-300">{t('downloads')}</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <Users className="w-4 h-4 text-blue-500" />
                <span className="font-semibold text-gray-300">{t('users')}</span>
              </div>
            </div>
          </div>

          {/* Right Side - Mobile Mockup */}
          <div className="relative">
            <div className="relative max-w-sm mx-auto">
              {/* Floating Icons */}
              <div className="absolute -top-8 -left-8 w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl backdrop-blur-sm bg-green-500/10 border border-green-500/20">
                <Zap className="w-6 h-6 text-green-500" />
              </div>
              
              <div className="absolute -bottom-6 -right-6 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl backdrop-blur-sm bg-blue-500/10 border border-blue-500/20">
                <TrendingUp className="w-5 h-5 text-blue-500" />
              </div>

              {/* Mobile Phone Mockup */}
              <div className="relative z-10 backdrop-blur-xl rounded-[3rem] p-4 shadow-2xl border bg-gray-800/50 border-gray-600/30">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-[2.5rem] p-2 shadow-inner">
                  {/* Status Bar */}
                  <div className="flex items-center justify-between px-6 py-3 text-white text-sm">
                    <span className="font-medium">9:41</span>
                    <div className="flex items-center space-x-1">
                      <div className="w-4 h-2 bg-white rounded-sm opacity-60" />
                      <div className="w-6 h-3 border border-white rounded-sm opacity-60">
                        <div className="w-4 h-1.5 bg-white rounded-sm m-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* App Content */}
                  <div className="px-6 py-8 space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-white text-xl font-bold">Good Morning!</h3>
                        <p className="text-gray-400 text-sm">Ready for your workout?</p>
                      </div>
                      <div className="w-12 h-12 rounded-full flex items-center justify-center bg-green-500">
                        <span className="text-white font-bold">AI</span>
                      </div>
                    </div>

                    {/* Progress Card */}
                    <div className="rounded-2xl p-6 bg-green-500/10">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-white font-semibold">Today's Progress</span>
                        <span className="text-green-400 text-sm font-bold">85%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
                        <div className="h-3 rounded-full bg-green-500 w-[85%]" />
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-white font-bold text-lg">2.5k</div>
                          <div className="text-gray-400 text-xs">Calories</div>
                        </div>
                        <div>
                          <div className="text-white font-bold text-lg">45m</div>
                          <div className="text-gray-400 text-xs">Workout</div>
                        </div>
                        <div>
                          <div className="text-white font-bold text-lg">12k</div>
                          <div className="text-gray-400 text-xs">Steps</div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-4">
                      <button className="p-4 rounded-xl text-white font-semibold text-left bg-blue-500 hover:bg-blue-600 transition-colors">
                        <div className="text-sm opacity-80 mb-1">Quick Start</div>
                        <div>Workout</div>
                      </button>
                      <button className="p-4 rounded-xl text-white font-semibold text-left bg-gray-700 hover:bg-gray-600 transition-colors">
                        <div className="text-sm opacity-80 mb-1">AI Coach</div>
                        <div>Chat</div>
                      </button>
                    </div>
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
