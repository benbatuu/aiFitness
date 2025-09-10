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
  Trophy,
  Award,
  Target,
  Users,
  Calendar,
  Clock,
  Star,
  Play,
  Pause,
  CheckCircle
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

export function ChallengesPage() {
  const { theme } = useTheme()
  const params = useParams()
  const locale = params.locale as string
  const [translations, setTranslations] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [activeTab, setActiveTab] = useState("challenges")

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

  // Mock challenges data
  const challenges = [
    {
      id: 1,
      name: "7-Day Plank Challenge",
      description: "Build core strength with daily plank exercises",
      duration: 7,
      participants: 1234,
      rewards: "Core Strength Badge",
      rules: "Complete 1 minute plank daily",
      status: "active",
      startDate: "2024-01-15",
      endDate: "2024-01-22",
      difficulty: "beginner",
      category: "strength"
    },
    {
      id: 2,
      name: "30-Day Cardio Blast",
      description: "Improve cardiovascular health with daily cardio",
      duration: 30,
      participants: 856,
      rewards: "Cardio Master Badge",
      rules: "30 minutes cardio daily",
      status: "upcoming",
      startDate: "2024-02-01",
      endDate: "2024-03-02",
      difficulty: "intermediate",
      category: "cardio"
    },
    {
      id: 3,
      name: "Flexibility Flow",
      description: "Enhance flexibility with daily stretching",
      duration: 14,
      participants: 2103,
      rewards: "Flexibility Badge",
      rules: "20 minutes stretching daily",
      status: "completed",
      startDate: "2024-01-01",
      endDate: "2024-01-15",
      difficulty: "beginner",
      category: "flexibility"
    }
  ]

  // Mock badges data
  const badges = [
    {
      id: 1,
      name: "Core Strength Badge",
      description: "Earned by completing core challenges",
      icon: "💪",
      rarity: "common",
      earnedBy: 1234,
      requirements: "Complete 7-day plank challenge"
    },
    {
      id: 2,
      name: "Cardio Master Badge",
      description: "Earned by completing cardio challenges",
      icon: "❤️",
      rarity: "rare",
      earnedBy: 856,
      requirements: "Complete 30-day cardio challenge"
    },
    {
      id: 3,
      name: "Flexibility Badge",
      description: "Earned by completing flexibility challenges",
      icon: "🧘",
      rarity: "common",
      earnedBy: 2103,
      requirements: "Complete 14-day flexibility challenge"
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Active</Badge>
      case "upcoming":
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">Upcoming</Badge>
      case "completed":
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300">Completed</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Beginner</Badge>
      case "intermediate":
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">Intermediate</Badge>
      case "advanced":
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">Advanced</Badge>
      default:
        return <Badge variant="outline">{difficulty}</Badge>
    }
  }

  const getRarityBadge = (rarity: string) => {
    switch (rarity) {
      case "common":
        return <Badge variant="secondary">Common</Badge>
      case "rare":
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">Rare</Badge>
      case "epic":
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300">Epic</Badge>
      case "legendary":
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">Legendary</Badge>
      default:
        return <Badge variant="outline">{rarity}</Badge>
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
            {t('challenges.title')}
          </h1>
          <p className={`mt-2 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {t('challenges.subtitle')}
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          {t('challenges.createChallenge')}
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit">
        <Button
          variant={activeTab === "challenges" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("challenges")}
        >
          {t('challenges.challenges')}
        </Button>
        <Button
          variant={activeTab === "badges" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("badges")}
        >
          {t('challenges.badges')}
        </Button>
        <Button
          variant={activeTab === "leaderboard" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("leaderboard")}
        >
          {t('challenges.leaderboard')}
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
                  placeholder={t('challenges.searchPlaceholder')}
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
            {activeTab === "challenges" && (
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder={t('challenges.filterByStatus')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('challenges.allStatuses')}</SelectItem>
                  <SelectItem value="active">{t('challenges.active')}</SelectItem>
                  <SelectItem value="upcoming">{t('challenges.upcoming')}</SelectItem>
                  <SelectItem value="completed">{t('challenges.completed')}</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Content based on active tab */}
      {activeTab === "challenges" ? (
        <div className="space-y-4">
          {challenges.map((challenge) => (
            <Card key={challenge.id} className={`${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className={`font-semibold ${
                          theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}>
                          {challenge.name}
                        </h3>
                        {getStatusBadge(challenge.status)}
                        {getDifficultyBadge(challenge.difficulty)}
                      </div>
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {challenge.description}
                      </p>
                      <div className="flex items-center space-x-4 mt-2 text-sm">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                            {challenge.startDate} - {challenge.endDate}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                            {challenge.participants} participants
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Award className="w-4 h-4 text-gray-400" />
                          <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                            {challenge.rewards}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {challenge.duration} days
                      </p>
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {challenge.category}
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>{t('challenges.actions')}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" />
                          {t('challenges.viewDetails')}
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          {t('challenges.editChallenge')}
                        </DropdownMenuItem>
                        {challenge.status === 'active' ? (
                          <DropdownMenuItem>
                            <Pause className="w-4 h-4 mr-2" />
                            {t('challenges.pauseChallenge')}
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem>
                            <Play className="w-4 h-4 mr-2" />
                            {t('challenges.startChallenge')}
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="w-4 h-4 mr-2" />
                          {t('challenges.deleteChallenge')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : activeTab === "badges" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {badges.map((badge) => (
            <Card key={badge.id} className={`${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{badge.icon}</div>
                    <div>
                      <CardTitle className={`text-lg ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        {badge.name}
                      </CardTitle>
                      <CardDescription>
                        {badge.description}
                      </CardDescription>
                    </div>
                  </div>
                  {getRarityBadge(badge.rarity)}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                      Earned by:
                    </span>
                    <span className="font-medium">{badge.earnedBy} users</span>
                  </div>
                  <div className="text-sm">
                    <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                      Requirements:
                    </p>
                    <p className="font-medium">{badge.requirements}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className={`${
          theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <CardHeader>
            <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
              {t('challenges.leaderboard')}
            </CardTitle>
            <CardDescription>
              {t('challenges.leaderboardDesc')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((rank) => (
                <div key={rank} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      rank === 1 ? 'bg-yellow-100 text-yellow-800' :
                      rank === 2 ? 'bg-gray-100 text-gray-800' :
                      rank === 3 ? 'bg-orange-100 text-orange-800' :
                      'bg-gray-50 text-gray-600'
                    }`}>
                      {rank}
                    </div>
                    <div>
                      <h4 className="font-medium">User {rank}</h4>
                      <p className="text-sm text-gray-500">{rank * 150} points</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Trophy className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm font-medium">{rank * 3} badges</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Challenge Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className={`${
          theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <Trophy className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  12
                </p>
                <p className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Active Challenges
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
                  4,193
                </p>
                <p className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Total Participants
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
                <Award className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  28
                </p>
                <p className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Available Badges
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
