"use client"

import { useTheme } from "next-themes"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Eye, 
  Download,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Activity,
  Clock,
  Target,
  Calendar,
  Smartphone,
  Globe,
  Heart,
  Dumbbell,
  Apple
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function AnalyticsPage() {
  const { theme } = useTheme()
  const params = useParams()
  const locale = params.locale as string
  const [translations, setTranslations] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("overview")
  const [timeRange, setTimeRange] = useState("30d")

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

  // Mock analytics data
  const userMetrics = [
    {
      title: "Total Users",
      value: "12,345",
      change: "+12.5%",
      changeType: "positive",
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: "Active Users (DAU)",
      value: "8,901",
      change: "+8.2%",
      changeType: "positive",
      icon: Activity,
      color: "text-green-600"
    },
    {
      title: "Retention Rate (D7)",
      value: "78.5%",
      change: "+2.1%",
      changeType: "positive",
      icon: Target,
      color: "text-purple-600"
    },
    {
      title: "Session Duration",
      value: "24.5 min",
      change: "-1.2%",
      changeType: "negative",
      icon: Clock,
      color: "text-orange-600"
    }
  ]

  const funnelData = [
    { stage: "App Downloads", users: 10000, percentage: 100 },
    { stage: "Account Created", users: 8500, percentage: 85 },
    { stage: "First Workout", users: 6800, percentage: 68 },
    { stage: "Week 1 Active", users: 5100, percentage: 51 },
    { stage: "Week 4 Active", users: 3400, percentage: 34 },
    { stage: "Premium Conversion", users: 850, percentage: 8.5 }
  ]

  const featureUsage = [
    { name: "Workouts", usage: 8234, percentage: 67, icon: Dumbbell, color: "text-blue-500" },
    { name: "Nutrition", usage: 5189, percentage: 42, icon: Apple, color: "text-green-500" },
    { name: "Challenges", usage: 3456, percentage: 28, icon: Target, color: "text-purple-500" },
    { name: "Progress Tracking", usage: 2890, percentage: 23, icon: TrendingUp, color: "text-orange-500" }
  ]

  const deviceStats = [
    { platform: "iOS", users: 6789, percentage: 55, icon: Smartphone, color: "text-blue-500" },
    { platform: "Android", users: 5556, percentage: 45, icon: Smartphone, color: "text-green-500" }
  ]

  const retentionData = [
    { period: "Day 1", rate: 100 },
    { period: "Day 3", rate: 78 },
    { period: "Day 7", rate: 65 },
    { period: "Day 14", rate: 52 },
    { period: "Day 30", rate: 41 }
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className={`text-3xl font-bold ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            {t('analytics.title')}
          </h1>
          <p className={`mt-2 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {t('analytics.subtitle')}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit">
        <Button
          variant={activeTab === "overview" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("overview")}
        >
          {t('analytics.overview')}
        </Button>
        <Button
          variant={activeTab === "users" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("users")}
        >
          {t('analytics.users')}
        </Button>
        <Button
          variant={activeTab === "features" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("features")}
        >
          {t('analytics.features')}
        </Button>
        <Button
          variant={activeTab === "funnel" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("funnel")}
        >
          {t('analytics.funnel')}
        </Button>
      </div>

      {/* Content based on active tab */}
      {activeTab === "overview" ? (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {userMetrics.map((metric, index) => (
              <Card key={index} className={`${
                theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
              }`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={`text-sm font-medium ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {metric.title}
                      </p>
                      <p className={`text-2xl font-bold ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        {metric.value}
                      </p>
                    </div>
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
                    }`}>
                      <metric.icon className={`w-6 h-6 ${metric.color}`} />
                    </div>
                  </div>
                  <div className="flex items-center mt-2">
                    {metric.changeType === 'positive' ? (
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                    )}
                    <span className={`text-sm ${
                      metric.changeType === 'positive' ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {metric.change}
                    </span>
                    <span className={`text-sm ml-1 ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      vs last period
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Device Statistics */}
          <Card className={`${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <CardHeader>
              <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                {t('analytics.deviceStats')}
              </CardTitle>
              <CardDescription>
                {t('analytics.deviceStatsDesc')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {deviceStats.map((device, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <device.icon className={`w-5 h-5 ${device.color}`} />
                      <div>
                        <h4 className="font-medium">{device.platform}</h4>
                        <p className="text-sm text-gray-500">{device.users.toLocaleString()} users</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{device.percentage}%</p>
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                        <div 
                          className="bg-blue-500 h-2 rounded-full" 
                          style={{ width: `${device.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      ) : activeTab === "users" ? (
        <div className="space-y-6">
          {/* User Retention */}
          <Card className={`${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <CardHeader>
              <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                {t('analytics.userRetention')}
              </CardTitle>
              <CardDescription>
                {t('analytics.userRetentionDesc')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {retentionData.map((data, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{data.period}</h4>
                      <p className="text-sm text-gray-500">User retention rate</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{data.rate}%</p>
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                        <div 
                          className="bg-green-500 h-2 rounded-full" 
                          style={{ width: `${data.rate}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      ) : activeTab === "features" ? (
        <div className="space-y-6">
          {/* Feature Usage */}
          <Card className={`${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <CardHeader>
              <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                {t('analytics.featureUsage')}
              </CardTitle>
              <CardDescription>
                {t('analytics.featureUsageDesc')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {featureUsage.map((feature, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <feature.icon className={`w-5 h-5 ${feature.color}`} />
                      <div>
                        <h4 className="font-medium">{feature.name}</h4>
                        <p className="text-sm text-gray-500">{feature.usage.toLocaleString()} users</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{feature.percentage}%</p>
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                        <div 
                          className="bg-purple-500 h-2 rounded-full" 
                          style={{ width: `${feature.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Conversion Funnel */}
          <Card className={`${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <CardHeader>
              <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                {t('analytics.conversionFunnel')}
              </CardTitle>
              <CardDescription>
                {t('analytics.conversionFunnelDesc')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {funnelData.map((stage, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{stage.stage}</h4>
                      <p className="text-sm text-gray-500">{stage.users.toLocaleString()} users</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{stage.percentage}%</p>
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                        <div 
                          className="bg-blue-500 h-2 rounded-full" 
                          style={{ width: `${stage.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Funnel Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className={`${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className={`text-2xl font-bold ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      8.5%
                    </p>
                    <p className={`text-sm ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Conversion Rate
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className={`${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className={`text-2xl font-bold ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      34%
                    </p>
                    <p className={`text-sm ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Week 4 Retention
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className={`${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className={`text-2xl font-bold ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      850
                    </p>
                    <p className={`text-sm ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Premium Users
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
