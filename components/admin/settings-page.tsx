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
  Settings,
  Users,
  Key,
  Globe,
  Shield,
  FileText,
  Bell,
  Palette,
  Database,
  Save,
  RefreshCw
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

export function SettingsPage() {
  const { theme } = useTheme()
  const params = useParams()
  const locale = params.locale as string
  const [translations, setTranslations] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("general")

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

  // Mock admin users data
  const adminUsers = [
    {
      id: 1,
      name: "John Admin",
      email: "john@fitnessapp.com",
      role: "Super Admin",
      lastLogin: "2024-01-20 14:30",
      status: "active",
      permissions: ["all"]
    },
    {
      id: 2,
      name: "Sarah Manager",
      email: "sarah@fitnessapp.com",
      role: "Content Manager",
      lastLogin: "2024-01-20 10:15",
      status: "active",
      permissions: ["content", "users"]
    },
    {
      id: 3,
      name: "Mike Support",
      email: "mike@fitnessapp.com",
      role: "Support Agent",
      lastLogin: "2024-01-19 16:45",
      status: "inactive",
      permissions: ["users", "support"]
    }
  ]

  // Mock API keys data
  const apiKeys = [
    {
      id: 1,
      name: "Firebase Auth",
      key: "AIzaSyB...",
      service: "Authentication",
      status: "active",
      lastUsed: "2024-01-20 15:30",
      permissions: ["auth", "users"]
    },
    {
      id: 2,
      name: "RevenueCat",
      key: "rcv_...",
      service: "Subscriptions",
      status: "active",
      lastUsed: "2024-01-20 14:20",
      permissions: ["subscriptions", "payments"]
    },
    {
      id: 3,
      name: "Push Notifications",
      key: "pn_...",
      service: "Notifications",
      status: "active",
      lastUsed: "2024-01-20 12:10",
      permissions: ["notifications"]
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Active</Badge>
      case "inactive":
        return <Badge variant="secondary">Inactive</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "Super Admin":
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">Super Admin</Badge>
      case "Content Manager":
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">Content Manager</Badge>
      case "Support Agent":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Support Agent</Badge>
      default:
        return <Badge variant="outline">{role}</Badge>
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
            {t('settings.title')}
          </h1>
          <p className={`mt-2 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {t('settings.subtitle')}
          </p>
        </div>
        <Button>
          <Save className="w-4 h-4 mr-2" />
          {t('settings.saveChanges')}
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit">
        <Button
          variant={activeTab === "general" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("general")}
        >
          {t('settings.general')}
        </Button>
        <Button
          variant={activeTab === "admins" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("admins")}
        >
          {t('settings.admins')}
        </Button>
        <Button
          variant={activeTab === "api" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("api")}
        >
          {t('settings.apiKeys')}
        </Button>
        <Button
          variant={activeTab === "legal" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("legal")}
        >
          {t('settings.legal')}
        </Button>
      </div>

      {/* Content based on active tab */}
      {activeTab === "general" ? (
        <div className="space-y-6">
          {/* App Settings */}
          <Card className={`${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <CardHeader>
              <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                {t('settings.appSettings')}
              </CardTitle>
              <CardDescription>
                {t('settings.appSettingsDesc')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t('settings.appName')}
                  </label>
                  <Input 
                    defaultValue="AI Fitness Coach"
                    className={theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t('settings.defaultLanguage')}
                  </label>
                  <Select defaultValue="en">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="tr">Turkish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t('settings.defaultTheme')}
                  </label>
                  <Select defaultValue="system">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t('settings.timezone')}
                  </label>
                  <Select defaultValue="utc">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="utc">UTC</SelectItem>
                      <SelectItem value="est">EST</SelectItem>
                      <SelectItem value="pst">PST</SelectItem>
                      <SelectItem value="cet">CET</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Feature Toggles */}
          <Card className={`${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <CardHeader>
              <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                {t('settings.featureToggles')}
              </CardTitle>
              <CardDescription>
                {t('settings.featureTogglesDesc')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Challenges", description: "Enable challenge system", enabled: true },
                  { name: "Social Features", description: "Enable social sharing and community", enabled: true },
                  { name: "AI Recommendations", description: "Enable AI-powered recommendations", enabled: true },
                  { name: "Premium Features", description: "Enable premium subscription features", enabled: true },
                  { name: "Push Notifications", description: "Enable push notifications", enabled: false },
                  { name: "Analytics Tracking", description: "Enable user analytics tracking", enabled: true }
                ].map((feature, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{feature.name}</h4>
                      <p className="text-sm text-gray-500">{feature.description}</p>
                    </div>
                    <Button variant={feature.enabled ? "default" : "outline"} size="sm">
                      {feature.enabled ? "Enabled" : "Disabled"}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      ) : activeTab === "admins" ? (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className={`text-xl font-semibold ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              {t('settings.adminUsers')}
            </h2>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              {t('settings.addAdmin')}
            </Button>
          </div>
          {adminUsers.map((admin) => (
            <Card key={admin.id} className={`${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className={`font-semibold ${
                          theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}>
                          {admin.name}
                        </h3>
                        {getRoleBadge(admin.role)}
                        {getStatusBadge(admin.status)}
                      </div>
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {admin.email}
                      </p>
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        Last login: {admin.lastLogin}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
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
                        <DropdownMenuLabel>{t('settings.actions')}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" />
                          {t('settings.viewDetails')}
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          {t('settings.editPermissions')}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="w-4 h-4 mr-2" />
                          {t('settings.removeAdmin')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : activeTab === "api" ? (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className={`text-xl font-semibold ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              {t('settings.apiKeys')}
            </h2>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              {t('settings.addApiKey')}
            </Button>
          </div>
          {apiKeys.map((apiKey) => (
            <Card key={apiKey.id} className={`${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                      <Key className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className={`font-semibold ${
                          theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}>
                          {apiKey.name}
                        </h3>
                        {getStatusBadge(apiKey.status)}
                      </div>
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {apiKey.service} • {apiKey.key}
                      </p>
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        Last used: {apiKey.lastUsed}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Regenerate
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>{t('settings.actions')}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" />
                          {t('settings.viewKey')}
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          {t('settings.editPermissions')}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="w-4 h-4 mr-2" />
                          {t('settings.deleteKey')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Legal Documents */}
          <Card className={`${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <CardHeader>
              <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                {t('settings.legalDocuments')}
              </CardTitle>
              <CardDescription>
                {t('settings.legalDocumentsDesc')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Privacy Policy", lastUpdated: "2024-01-15", status: "published" },
                  { name: "Terms of Service", lastUpdated: "2024-01-10", status: "published" },
                  { name: "Cookie Policy", lastUpdated: "2024-01-05", status: "draft" },
                  { name: "GDPR Compliance", lastUpdated: "2024-01-01", status: "published" }
                ].map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <div>
                        <h4 className="font-medium">{doc.name}</h4>
                        <p className="text-sm text-gray-500">Last updated: {doc.lastUpdated}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={doc.status === 'published' ? 'default' : 'secondary'}>
                        {doc.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* System Status */}
      <Card className={`${
        theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <CardHeader>
          <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
            {t('settings.systemStatus')}
          </CardTitle>
          <CardDescription>
            {t('settings.systemStatusDesc')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <h4 className="font-medium">Database</h4>
                <p className="text-sm text-gray-500">Operational</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <h4 className="font-medium">API Services</h4>
                <p className="text-sm text-gray-500">Operational</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div>
                <h4 className="font-medium">Push Notifications</h4>
                <p className="text-sm text-gray-500">Degraded</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
