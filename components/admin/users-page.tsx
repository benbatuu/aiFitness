"use client"

import { useTheme } from "next-themes"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Ban, 
  Download,
  Crown,
  Smartphone,
  Calendar,
  Mail,
  User
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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

export function UsersPage() {
  const { theme } = useTheme()
  const params = useParams()
  const locale = params.locale as string
  const [translations, setTranslations] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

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

  // Mock user data
  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      avatar: "/avatars/john.jpg",
      status: "premium",
      subscriptionStart: "2024-01-15",
      subscriptionEnd: "2024-02-15",
      device: "iOS",
      lastActive: "2 hours ago",
      joinDate: "2023-12-01"
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      avatar: "/avatars/jane.jpg",
      status: "free",
      subscriptionStart: null,
      subscriptionEnd: null,
      device: "Android",
      lastActive: "1 day ago",
      joinDate: "2024-01-10"
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike@example.com",
      avatar: "/avatars/mike.jpg",
      status: "banned",
      subscriptionStart: "2024-01-01",
      subscriptionEnd: "2024-01-31",
      device: "iOS",
      lastActive: "1 week ago",
      joinDate: "2023-11-15"
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "premium":
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">Premium</Badge>
      case "free":
        return <Badge variant="secondary">Free</Badge>
      case "banned":
        return <Badge variant="destructive">Banned</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getDeviceIcon = (device: string) => {
    return <Smartphone className="w-4 h-4" />
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className={`text-3xl font-bold ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            {t('users.title')}
          </h1>
          <p className={`mt-2 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {t('users.subtitle')}
          </p>
        </div>
        <Button>
          <Download className="w-4 h-4 mr-2" />
          {t('users.exportData')}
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
                  placeholder={t('users.searchPlaceholder')}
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
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder={t('users.filterByStatus')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('users.allUsers')}</SelectItem>
                <SelectItem value="premium">{t('users.premiumUsers')}</SelectItem>
                <SelectItem value="free">{t('users.freeUsers')}</SelectItem>
                <SelectItem value="banned">{t('users.bannedUsers')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users List */}
      <div className="space-y-4">
        {users.map((user) => (
          <Card key={user.id} className={`${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className={`font-semibold ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        {user.name}
                      </h3>
                      {getStatusBadge(user.status)}
                    </div>
                    <div className="flex items-center space-x-4 mt-1">
                      <div className="flex items-center space-x-1">
                        <Mail className="w-3 h-3 text-gray-400" />
                        <span className={`text-sm ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {user.email}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {getDeviceIcon(user.device)}
                        <span className={`text-sm ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {user.device}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3 text-gray-400" />
                        <span className={`text-sm ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {t('users.lastActive')}: {user.lastActive}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {user.status === 'premium' && (
                    <div className="text-right">
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {t('users.subscription')}
                      </p>
                      <p className={`text-sm font-medium ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        {user.subscriptionStart} - {user.subscriptionEnd}
                      </p>
                    </div>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>{t('users.actions')}</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <Eye className="w-4 h-4 mr-2" />
                        {t('users.viewDetails')}
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="w-4 h-4 mr-2" />
                        {t('users.editUser')}
                      </DropdownMenuItem>
                      {user.status === 'premium' ? (
                        <DropdownMenuItem>
                          <User className="w-4 h-4 mr-2" />
                          {t('users.downgradeToFree')}
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem>
                          <Crown className="w-4 h-4 mr-2" />
                          {t('users.upgradeToPremium')}
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                      {user.status === 'banned' ? (
                        <DropdownMenuItem>
                          <User className="w-4 h-4 mr-2" />
                          {t('users.unbanUser')}
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem className="text-red-600">
                          <Ban className="w-4 h-4 mr-2" />
                          {t('users.banUser')}
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" disabled>
            {t('users.previous')}
          </Button>
          <Button variant="outline" size="sm">1</Button>
          <Button variant="outline" size="sm">2</Button>
          <Button variant="outline" size="sm">3</Button>
          <Button variant="outline" size="sm">
            {t('users.next')}
          </Button>
        </div>
      </div>
    </div>
  )
}
