"use client"

import { useTheme } from "next-themes"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Settings, 
  FileText, 
  MessageSquare,
  Activity,
  CreditCard,
  Bell,
  HelpCircle,
  LogOut,
  Menu,
  X,
  Dumbbell,
  Apple,
  Trophy,
  Target,
  Send
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"

interface AdminSidebarProps {
  isCollapsed?: boolean
  onToggle?: () => void
}

export function AdminSidebar({ isCollapsed = false, onToggle }: AdminSidebarProps) {
  const { theme } = useTheme()
  const params = useParams()
  const pathname = usePathname()
  const locale = params.locale as string
  const [translations, setTranslations] = useState<any>(null)
  const [isMobile, setIsMobile] = useState(false)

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

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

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

  const navigationItems = [
    {
      icon: LayoutDashboard,
      label: "sidebar.dashboard",
      href: `/${locale}/admin`,
      badge: null
    },
    {
      icon: Users,
      label: "sidebar.users",
      href: `/${locale}/admin/users`,
      badge: "12"
    },
    {
      icon: Dumbbell,
      label: "sidebar.workouts",
      href: `/${locale}/admin/workouts`,
      badge: null
    },
    {
      icon: Apple,
      label: "sidebar.nutrition",
      href: `/${locale}/admin/nutrition`,
      badge: null
    },
    {
      icon: Trophy,
      label: "sidebar.challenges",
      href: `/${locale}/admin/challenges`,
      badge: "3"
    },
    {
      icon: FileText,
      label: "sidebar.content",
      href: `/${locale}/admin/content`,
      badge: null
    },
    {
      icon: Send,
      label: "sidebar.notifications",
      href: `/${locale}/admin/notifications`,
      badge: "5"
    },
    {
      icon: CreditCard,
      label: "sidebar.subscriptions",
      href: `/${locale}/admin/subscriptions`,
      badge: null
    },
    {
      icon: BarChart3,
      label: "sidebar.analytics",
      href: `/${locale}/admin/analytics`,
      badge: null
    },
    {
      icon: Settings,
      label: "sidebar.settings",
      href: `/${locale}/admin/settings`,
      badge: null
    }
  ]

  const isActive = (href: string) => {
    if (href === `/${locale}/admin`) {
      return pathname === href
    }
    return pathname.startsWith(href)
  }

  return (
    <div className={`${isCollapsed ? 'w-16' : 'w-64'} transition-all duration-300 ${
      theme === 'dark' ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'
    } border-r h-screen flex flex-col`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className={`font-bold text-lg ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                {t('sidebar.title')}
              </span>
            </div>
          )}
          {isMobile && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              className="p-2"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const IconComponent = item.icon
          const active = isActive(item.href)
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                active
                  ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                  : `hover:bg-gray-100 dark:hover:bg-gray-800 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                    }`
              }`}
            >
              <IconComponent className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && (
                <>
                  <span className="flex-1">{t(item.label)}</span>
                  {item.badge && (
                    <Badge variant="secondary" className="text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}
            </Link>
          )
        })}
      </nav>

      <Separator className="mx-4" />

      {/* User Profile */}
      <div className="p-4">
        <div className={`flex items-center space-x-3 ${
          isCollapsed ? 'justify-center' : ''
        }`}>
          <Avatar className="w-8 h-8">
            <AvatarImage src="/admin-avatar.jpg" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                {t('sidebar.adminName')}
              </p>
              <p className={`text-xs ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {t('sidebar.adminRole')}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      {!isCollapsed && (
        <div className="p-4 space-y-2">
          <Button variant="outline" size="sm" className="w-full justify-start">
            <Bell className="w-4 h-4 mr-2" />
            {t('sidebar.notifications')}
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start">
            <HelpCircle className="w-4 h-4 mr-2" />
            {t('sidebar.help')}
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start text-red-600 hover:text-red-700">
            <LogOut className="w-4 h-4 mr-2" />
            {t('sidebar.logout')}
          </Button>
        </div>
      )}
    </div>
  )
}
