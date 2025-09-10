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
  Clock,
  Users,
  Apple,
  Utensils,
  Coffee,
  Sun,
  Moon,
  Star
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

export function NutritionPage() {
  const { theme } = useTheme()
  const params = useParams()
  const locale = params.locale as string
  const [translations, setTranslations] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [activeTab, setActiveTab] = useState("recipes")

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

  // Mock recipe data
  const recipes = [
    {
      id: 1,
      name: "Protein Pancakes",
      description: "High-protein pancakes perfect for breakfast",
      category: "breakfast",
      prepTime: 15,
      calories: 320,
      protein: 25,
      carbs: 30,
      fat: 8,
      rating: 4.8,
      servings: 2,
      image: "/recipes/pancakes.jpg",
      status: "published"
    },
    {
      id: 2,
      name: "Grilled Chicken Salad",
      description: "Fresh and healthy salad with grilled chicken",
      category: "lunch",
      prepTime: 20,
      calories: 280,
      protein: 35,
      carbs: 15,
      fat: 12,
      rating: 4.6,
      servings: 1,
      image: "/recipes/salad.jpg",
      status: "published"
    },
    {
      id: 3,
      name: "Quinoa Buddha Bowl",
      description: "Nutritious bowl with quinoa and vegetables",
      category: "dinner",
      prepTime: 25,
      calories: 450,
      protein: 18,
      carbs: 55,
      fat: 16,
      rating: 4.9,
      servings: 1,
      image: "/recipes/buddha-bowl.jpg",
      status: "draft"
    }
  ]

  // Mock meal plans
  const mealPlans = [
    {
      id: 1,
      name: "7-Day Low Carb Plan",
      description: "Complete low-carb meal plan for weight loss",
      duration: 7,
      calories: 1500,
      participants: 234,
      status: "active",
      createdAt: "2024-01-15"
    },
    {
      id: 2,
      name: "Muscle Building Plan",
      description: "High-protein meal plan for muscle growth",
      duration: 14,
      calories: 2500,
      participants: 189,
      status: "active",
      createdAt: "2024-01-10"
    }
  ]

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "breakfast":
        return <Sun className="w-4 h-4 text-yellow-500" />
      case "lunch":
        return <Utensils className="w-4 h-4 text-orange-500" />
      case "dinner":
        return <Moon className="w-4 h-4 text-blue-500" />
      case "snack":
        return <Apple className="w-4 h-4 text-green-500" />
      default:
        return <Utensils className="w-4 h-4 text-gray-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "published":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Published</Badge>
      case "draft":
        return <Badge variant="secondary">Draft</Badge>
      case "active":
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">Active</Badge>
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
            {t('nutrition.title')}
          </h1>
          <p className={`mt-2 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {t('nutrition.subtitle')}
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          {t('nutrition.addRecipe')}
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit">
        <Button
          variant={activeTab === "recipes" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("recipes")}
        >
          {t('nutrition.recipes')}
        </Button>
        <Button
          variant={activeTab === "mealPlans" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("mealPlans")}
        >
          {t('nutrition.mealPlans')}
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
                  placeholder={t('nutrition.searchPlaceholder')}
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
            {activeTab === "recipes" && (
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder={t('nutrition.filterByCategory')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('nutrition.allCategories')}</SelectItem>
                  <SelectItem value="breakfast">{t('nutrition.breakfast')}</SelectItem>
                  <SelectItem value="lunch">{t('nutrition.lunch')}</SelectItem>
                  <SelectItem value="dinner">{t('nutrition.dinner')}</SelectItem>
                  <SelectItem value="snack">{t('nutrition.snack')}</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Content based on active tab */}
      {activeTab === "recipes" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe) => (
            <Card key={recipe.id} className={`${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    {getCategoryIcon(recipe.category)}
                    <CardTitle className={`text-lg ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {recipe.name}
                    </CardTitle>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>{t('nutrition.actions')}</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <Eye className="w-4 h-4 mr-2" />
                        {t('nutrition.viewDetails')}
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="w-4 h-4 mr-2" />
                        {t('nutrition.editRecipe')}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="w-4 h-4 mr-2" />
                        {t('nutrition.deleteRecipe')}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <CardDescription>
                  {recipe.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{recipe.rating}</span>
                    </div>
                    {getStatusBadge(recipe.status)}
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                        {recipe.prepTime} min
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                        {recipe.servings} servings
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 text-sm">
                    <div className="text-center">
                      <div className="font-medium">{recipe.calories}</div>
                      <div className="text-gray-500">Cal</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium">{recipe.protein}g</div>
                      <div className="text-gray-500">Protein</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium">{recipe.carbs}g</div>
                      <div className="text-gray-500">Carbs</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium">{recipe.fat}g</div>
                      <div className="text-gray-500">Fat</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {mealPlans.map((plan) => (
            <Card key={plan.id} className={`${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                      <Utensils className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className={`font-semibold ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        {plan.name}
                      </h3>
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {plan.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {plan.duration} days • {plan.calories} cal/day
                      </p>
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {plan.participants} users
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(plan.status)}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>{t('nutrition.actions')}</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Eye className="w-4 h-4 mr-2" />
                            {t('nutrition.viewPlan')}
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            {t('nutrition.editPlan')}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="w-4 h-4 mr-2" />
                            {t('nutrition.deletePlan')}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Categories Overview */}
      <Card className={`${
        theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <CardHeader>
          <CardTitle className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
            {t('nutrition.categories')}
          </CardTitle>
          <CardDescription>
            {t('nutrition.categoriesDesc')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <Sun className="w-6 h-6 text-yellow-500" />
              <div>
                <h4 className="font-medium">Breakfast</h4>
                <p className="text-sm text-gray-500">15 recipes</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <Utensils className="w-6 h-6 text-orange-500" />
              <div>
                <h4 className="font-medium">Lunch</h4>
                <p className="text-sm text-gray-500">12 recipes</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <Moon className="w-6 h-6 text-blue-500" />
              <div>
                <h4 className="font-medium">Dinner</h4>
                <p className="text-sm text-gray-500">18 recipes</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <Apple className="w-6 h-6 text-green-500" />
              <div>
                <h4 className="font-medium">Snacks</h4>
                <p className="text-sm text-gray-500">8 recipes</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
