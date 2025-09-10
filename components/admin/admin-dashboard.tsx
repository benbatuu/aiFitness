"use client"

import { useTheme } from "next-themes"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Bell,
  Star
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function AdminDashboard() {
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
        const fallback = await import(`@/i18n/messages/en.json`)
        setTranslations(fallback.default)
      }
    }
    loadTranslations()
  }, [locale])

  const t = (key: string) => {
    if (!translations?.admin) return key
    
    const keys = key.split('.')
    let value = translations.admin
    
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
      title: t('dashboard.stats.totalUsers'),
      value: "12,345",
      change: "+12.5%",
      changeType: "positive" as const,
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: t('dashboard.stats.premiumSubscriptions'),
      value: "3,456",
      change: "+8.2%",
      changeType: "positive" as const,
      icon: Star,
      color: "text-yellow-600"
    },
    {
      title: t('dashboard.stats.monthlyRevenue'),
      value: "$45,678",
      change: "+15.3%",
      changeType: "positive" as const,
      icon: DollarSign,
      color: "text-green-600"
    },
    {
      title: t('dashboard.stats.retentionRate'),
      value: "78.5%",
      change: "+2.1%",
      changeType: "positive" as const,
      icon: TrendingUp,
      color: "text-purple-600"
    }
  ]

  const recentActivities = [
    {
      id: 1,
      type: "user",
      message: t('dashboard.activities.newUser'),
      time: "2 minutes ago",
      icon: Users
    },
    {
      id: 2,
      type: "subscription",
      message: t('dashboard.activities.newSubscription'),
      time: "5 minutes ago",
      icon: Star
    },
    {
      id: 3,
      type: "workout",
      message: t('dashboard.activities.workoutCompleted'),
      time: "8 minutes ago",
      icon: Activity
    },
    {
      id: 4,
      type: "challenge",
      message: t('dashboard.activities.challengeStarted'),
      time: "12 minutes ago",
      icon: TrendingUp
    }
  ]

  const topFeatures = [
    {
      name: t('dashboard.features.workouts'),
      usage: "8,234",
      percentage: "67%",
      rating: 4.8
    },
    {
      name: t('dashboard.features.nutrition'),
      usage: "5,189",
      percentage: "42%",
      rating: 4.6
    },
    {
      name: t('dashboard.features.challenges'),
      usage: "3,456",
      percentage: "28%",
      rating: 4.9
    }
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className={`text-3xl font-bold ${
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        }`}>
          {t('dashboard.title')}
        </h1>
        <p className={`mt-2 ${
          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
        }`}>
          {t('dashboard.subtitle')}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon
          return (
            <Card key={index} className={`${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className={`text-sm font-medium ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {stat.title}
                </CardTitle>
                <IconComponent className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  {stat.value}
                </div>
                <div className="flex items-center space-x-1 text-xs">
                  {stat.changeType === 'positive' ? (
                    <ArrowUpRight className="h-3 w-3 text-green-600" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-red-600" />
                  )}
                  <span className={stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}>
                    {stat.change}
                  </span>
                  <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                    from last month
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className={`lg:col-span-2 ${
          theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <CardHeader>
            <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
              {t('dashboard.recentActivity')}
            </CardTitle>
            <CardDescription>
              {t('dashboard.recentActivityDesc')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const IconComponent = activity.icon
                return (
                  <div key={activity.id} className="flex items-center space-x-4">
                    <div className={`p-2 rounded-full ${
                      theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
                    }`}>
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        {activity.message}
                      </p>
                      <p className={`text-xs ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        {activity.time}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
            <Button variant="outline" className="w-full mt-4">
              {t('dashboard.viewAllActivity')}
            </Button>
          </CardContent>
        </Card>

        {/* Top Features */}
        <Card className={`${
          theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <CardHeader>
            <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
              {t('dashboard.topFeatures')}
            </CardTitle>
            <CardDescription>
              {t('dashboard.topFeaturesDesc')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topFeatures.map((feature, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {feature.name}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex items-center">
                        <Star className="h-3 w-3 text-yellow-400 fill-current" />
                        <span className={`text-xs ml-1 ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {feature.rating}
                        </span>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {feature.usage} users
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {feature.percentage}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              {t('dashboard.viewAllFeatures')}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className={`${
        theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <CardHeader>
          <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
            {t('dashboard.quickActions')}
          </CardTitle>
          <CardDescription>
            {t('dashboard.quickActionsDesc')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Users className="h-6 w-6" />
              <span className="text-sm">{t('dashboard.actions.manageUsers')}</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Activity className="h-6 w-6" />
              <span className="text-sm">{t('dashboard.actions.manageWorkouts')}</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Star className="h-6 w-6" />
              <span className="text-sm">{t('dashboard.actions.manageChallenges')}</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Bell className="h-6 w-6" />
              <span className="text-sm">{t('dashboard.actions.sendNotifications')}</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
