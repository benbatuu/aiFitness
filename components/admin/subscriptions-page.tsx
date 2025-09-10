"use client"

import { useTheme } from "next-themes"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Trash2, 
  CreditCard,
  DollarSign,
  Users,
  Calendar,
  CheckCircle,
  XCircle,
  TrendingUp,
  Settings,
  Globe,
  Smartphone,
  Crown
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function SubscriptionsPage() {
  const { theme } = useTheme()
  const params = useParams()
  const locale = params.locale as string
  const [translations, setTranslations] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [activeTab, setActiveTab] = useState("plans")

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

  // Mock subscription plans data
  const subscriptionPlans = [
    {
      id: 1,
      name: "Free Plan",
      description: "Basic features for getting started",
      price: 0,
      currency: "USD",
      billingCycle: "monthly",
      features: [
        "Basic workouts",
        "Limited nutrition tracking",
        "Community access",
        "Basic progress tracking"
      ],
      subscribers: 8567,
      status: "active",
      freeTrialDays: 7,
      platforms: ["iOS", "Android", "Web"]
    },
    {
      id: 2,
      name: "Premium Plan",
      description: "Advanced features for serious fitness enthusiasts",
      price: 9.99,
      currency: "USD",
      billingCycle: "monthly",
      features: [
        "Unlimited workouts",
        "Advanced nutrition tracking",
        "Personal trainer AI",
        "Detailed analytics",
        "Priority support",
        "Custom meal plans"
      ],
      subscribers: 3456,
      status: "active",
      freeTrialDays: 14,
      platforms: ["iOS", "Android", "Web"]
    },
    {
      id: 3,
      name: "Elite Plan",
      description: "Premium features for fitness professionals",
      price: 19.99,
      currency: "USD",
      billingCycle: "monthly",
      features: [
        "Everything in Premium",
        "1-on-1 coaching sessions",
        "Advanced AI recommendations",
        "Custom workout plans",
        "Nutritionist consultation",
        "White-label options"
      ],
      subscribers: 234,
      status: "active",
      freeTrialDays: 30,
      platforms: ["iOS", "Android", "Web"]
    }
  ]

  // Mock revenue data
  const revenueData = [
    {
      period: "This Month",
      revenue: 45678,
      growth: 12.5,
      subscriptions: 234,
      churnRate: 3.2
    },
    {
      period: "Last Month",
      revenue: 40123,
      growth: 8.3,
      subscriptions: 198,
      churnRate: 4.1
    }
  ]

  // Mock platform integrations
  const platformIntegrations = [
    {
      id: 1,
      name: "App Store",
      platform: "iOS",
      status: "connected",
      revenue: 23456,
      subscriptions: 1234,
      lastSync: "2024-01-20 10:30"
    },
    {
      id: 2,
      name: "Google Play",
      platform: "Android",
      status: "connected",
      revenue: 18923,
      subscriptions: 987,
      lastSync: "2024-01-20 10:25"
    },
    {
      id: 3,
      name: "RevenueCat",
      platform: "Cross-platform",
      status: "connected",
      revenue: 3299,
      subscriptions: 123,
      lastSync: "2024-01-20 10:20"
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Active</Badge>
      case "inactive":
        return <Badge variant="secondary">Inactive</Badge>
      case "connected":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Connected</Badge>
      case "disconnected":
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">Disconnected</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "iOS":
        return <Smartphone className="w-4 h-4 text-blue-500" />
      case "Android":
        return <Smartphone className="w-4 h-4 text-green-500" />
      case "Cross-platform":
        return <Globe className="w-4 h-4 text-purple-500" />
      default:
        return <Globe className="w-4 h-4 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className={`text-3xl font-bold ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            {t('subscriptions.title')}
          </h1>
          <p className={`mt-2 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {t('subscriptions.subtitle')}
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          {t('subscriptions.createPlan')}
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit">
        <Button
          variant={activeTab === "plans" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("plans")}
        >
          {t('subscriptions.plans')}
        </Button>
        <Button
          variant={activeTab === "revenue" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("revenue")}
        >
          {t('subscriptions.revenue')}
        </Button>
        <Button
          variant={activeTab === "integrations" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("integrations")}
        >
          {t('subscriptions.integrations')}
        </Button>
      </div>

      {/* Filters */}
      <Card className={`${
        theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`} />
                <Input
                  placeholder={t('subscriptions.searchPlaceholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`pl-10 ${
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300'
                  }`}
                />
              </div>
            </div>
            {activeTab === "plans" && (
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder={t('subscriptions.filterByStatus')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('subscriptions.allStatuses')}</SelectItem>
                  <SelectItem value="active">{t('subscriptions.active')}</SelectItem>
                  <SelectItem value="inactive">{t('subscriptions.inactive')}</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Content based on active tab */}
      {activeTab === "plans" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subscriptionPlans.map((plan) => (
            <Card key={plan.id} className={`${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            } ${plan.name === 'Premium Plan' ? 'ring-2 ring-blue-500' : ''}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Crown className={`w-5 h-5 ${
                      plan.name === 'Free Plan' ? 'text-gray-400' : 
                      plan.name === 'Premium Plan' ? 'text-yellow-500' : 'text-purple-500'
                    }`} />
                    <CardTitle className={`text-lg ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {plan.name}
                    </CardTitle>
                  </div>
                  {getStatusBadge(plan.status)}
                </div>
                <CardDescription>
                  {plan.description}
                </CardDescription>
                <div className="flex items-baseline space-x-1">
                  <span className={`text-3xl font-bold ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    ${plan.price}
                  </span>
                  <span className={`text-sm ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    /{plan.billingCycle}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Features:</h4>
                    <ul className="space-y-1">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Subscribers:</p>
                      <p className="font-medium">{plan.subscribers.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Free Trial:</p>
                      <p className="font-medium">{plan.freeTrialDays} days</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {plan.platforms.map((platform, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {platform}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>{t('subscriptions.actions')}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" />
                          {t('subscriptions.viewDetails')}
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Users className="w-4 h-4 mr-2" />
                          {t('subscriptions.viewSubscribers')}
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <TrendingUp className="w-4 h-4 mr-2" />
                          {t('subscriptions.viewAnalytics')}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="w-4 h-4 mr-2" />
                          {t('subscriptions.deletePlan')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : activeTab === "revenue" ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {revenueData.map((data, index) => (
              <Card key={index} className={`${
                theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
              }`}>
                <CardHeader>
                  <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                    {data.period}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Revenue:</span>
                      <span className={`text-2xl font-bold ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        ${data.revenue.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Growth:</span>
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <span className="text-green-500 font-medium">+{data.growth}%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>New Subscriptions:</span>
                      <span className="font-medium">{data.subscriptions}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Churn Rate:</span>
                      <span className="font-medium">{data.churnRate}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {platformIntegrations.map((integration) => (
            <Card key={integration.id} className={`${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                      {getPlatformIcon(integration.platform)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className={`font-semibold ${
                          theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}>
                          {integration.name}
                        </h3>
                        {getStatusBadge(integration.status)}
                      </div>
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {integration.platform} • Last sync: {integration.lastSync}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        Revenue: ${integration.revenue.toLocaleString()}
                      </p>
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        Subscriptions: {integration.subscriptions}
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>{t('subscriptions.actions')}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Settings className="w-4 h-4 mr-2" />
                          {t('subscriptions.configure')}
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <TrendingUp className="w-4 h-4 mr-2" />
                          {t('subscriptions.viewAnalytics')}
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Calendar className="w-4 h-4 mr-2" />
                          {t('subscriptions.syncNow')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Subscription Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className={`${
          theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  $45.6K
                </p>
                <p className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Monthly Revenue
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
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  3,690
                </p>
                <p className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Active Subscribers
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
                <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  12.5%
                </p>
                <p className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Growth Rate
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
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                <XCircle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <p className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  3.2%
                </p>
                <p className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Churn Rate
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
