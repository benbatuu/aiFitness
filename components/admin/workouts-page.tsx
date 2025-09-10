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
  Play,
  Clock,
  Users,
  Tag,
  Dumbbell,
  Heart,
  Zap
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

export function WorkoutsPage() {
  const { theme } = useTheme()
  const params = useParams()
  const locale = params.locale as string
  const [translations, setTranslations] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [filterLevel, setFilterLevel] = useState("all")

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

  // Mock workout data
  const workouts = [
    {
      id: 1,
      name: "Morning Cardio Blast",
      description: "High-intensity cardio workout to start your day",
      category: "cardio",
      level: "beginner",
      duration: 30,
      participants: 1234,
      tags: ["morning", "cardio", "beginner-friendly"],
      videoUrl: "https://example.com/video1",
      status: "published",
      createdAt: "2024-01-15"
    },
    {
      id: 2,
      name: "Upper Body Strength",
      description: "Build muscle and strength in your upper body",
      category: "strength",
      level: "intermediate",
      duration: 45,
      participants: 856,
      tags: ["upper-body", "strength", "muscle-building"],
      videoUrl: "https://example.com/video2",
      status: "published",
      createdAt: "2024-01-10"
    },
    {
      id: 3,
      name: "Yoga Flow for Flexibility",
      description: "Gentle yoga flow to improve flexibility and relaxation",
      category: "flexibility",
      level: "beginner",
      duration: 25,
      participants: 2103,
      tags: ["yoga", "flexibility", "relaxation"],
      videoUrl: "https://example.com/video3",
      status: "draft",
      createdAt: "2024-01-20"
    }
  ]

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "cardio":
        return <Heart className="w-4 h-4 text-red-500" />
      case "strength":
        return <Dumbbell className="w-4 h-4 text-blue-500" />
      case "flexibility":
        return <Zap className="w-4 h-4 text-purple-500" />
      default:
        return <Dumbbell className="w-4 h-4 text-gray-500" />
    }
  }

  const getLevelBadge = (level: string) => {
    switch (level) {
      case "beginner":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Beginner</Badge>
      case "intermediate":
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">Intermediate</Badge>
      case "advanced":
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">Advanced</Badge>
      default:
        return <Badge variant="outline">{level}</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "published":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Published</Badge>
      case "draft":
        return <Badge variant="secondary">Draft</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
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
            {t('workouts.title')}
          </h1>
          <p className={`mt-2 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {t('workouts.subtitle')}
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          {t('workouts.addWorkout')}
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
                  placeholder={t('workouts.searchPlaceholder')}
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
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder={t('workouts.filterByCategory')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('workouts.allCategories')}</SelectItem>
                <SelectItem value="cardio">{t('workouts.cardio')}</SelectItem>
                <SelectItem value="strength">{t('workouts.strength')}</SelectItem>
                <SelectItem value="flexibility">{t('workouts.flexibility')}</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterLevel} onValueChange={setFilterLevel}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder={t('workouts.filterByLevel')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('workouts.allLevels')}</SelectItem>
                <SelectItem value="beginner">{t('workouts.beginner')}</SelectItem>
                <SelectItem value="intermediate">{t('workouts.intermediate')}</SelectItem>
                <SelectItem value="advanced">{t('workouts.advanced')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Workouts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workouts.map((workout) => (
          <Card key={workout.id} className={`${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  {getCategoryIcon(workout.category)}
                  <CardTitle className={`text-lg ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {workout.name}
                  </CardTitle>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>{t('workouts.actions')}</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Eye className="w-4 h-4 mr-2" />
                      {t('workouts.viewDetails')}
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="w-4 h-4 mr-2" />
                      {t('workouts.editWorkout')}
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Play className="w-4 h-4 mr-2" />
                      {t('workouts.previewVideo')}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-red-600">
                      <Trash2 className="w-4 h-4 mr-2" />
                      {t('workouts.deleteWorkout')}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <CardDescription>
                {workout.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  {getLevelBadge(workout.level)}
                  {getStatusBadge(workout.status)}
                </div>
                
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                      {workout.duration} min
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                      {workout.participants}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {workout.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Categories Management */}
      <Card className={`${
        theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <CardHeader>
          <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
            {t('workouts.categories')}
          </CardTitle>
          <CardDescription>
            {t('workouts.categoriesDesc')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <Heart className="w-6 h-6 text-red-500" />
              <div>
                <h4 className="font-medium">Cardio</h4>
                <p className="text-sm text-gray-500">12 workouts</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <Dumbbell className="w-6 h-6 text-blue-500" />
              <div>
                <h4 className="font-medium">Strength</h4>
                <p className="text-sm text-gray-500">8 workouts</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <Zap className="w-6 h-6 text-purple-500" />
              <div>
                <h4 className="font-medium">Flexibility</h4>
                <p className="text-sm text-gray-500">6 workouts</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
