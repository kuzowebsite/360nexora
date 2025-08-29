"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Bell,
  Settings,
  User,
  Calendar,
  Clock,
  BarChart3,
  BookOpen,
  MessageSquare,
  Home,
  Users,
  Activity,
  TrendingUp,
  ArrowUp,
  Star,
  FileText,
  Send,
  MapPin,
  ArrowLeft,
  X,
  Mail,
} from "lucide-react"
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const competencyData = [
  { subject: "Удирдлага", A: 85, B: 78, C: 90, fullMark: 100 },
  { subject: "Харилцаа", A: 92, B: 85, C: 88, fullMark: 100 },
  { subject: "Хамтын ажил", A: 88, B: 90, C: 85, fullMark: 100 },
  { subject: "Асуудал шийдвэр", A: 90, B: 82, C: 92, fullMark: 100 },
  { subject: "Шинэлэг сэтгэлгээ", A: 87, B: 88, C: 85, fullMark: 100 },
  { subject: "Техник чадвар", A: 95, B: 85, C: 88, fullMark: 100 },
]

const trendData = [
  { quarter: "2023 Q1", score: 3.8 },
  { quarter: "2023 Q2", score: 4.0 },
  { quarter: "2023 Q3", score: 4.1 },
  { quarter: "2023 Q4", score: 4.2 },
]

const goalData = [
  { name: "Дууссан", value: 3, color: "#10b981" },
  { name: "Явагдаж буй", value: 2, color: "#f59e0b" },
  { name: "Хойшлогдсон", value: 1, color: "#ef4444" },
]

const feedbackData = [
  { category: "Эерэг", count: 24, percentage: 75 },
  { category: "Сайжруулах", count: 6, percentage: 19 },
  { category: "Сөрөг", count: 2, percentage: 6 },
]

export default function AssessmentApp() {
  const [activeView, setActiveView] = useState("home")
  const [showNotifications, setShowNotifications] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [settingsPage, setSettingsPage] = useState("")
  const [selectedAssessment, setSelectedAssessment] = useState(null)
  const [showAssessmentForm, setShowAssessmentForm] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")
  const [newFeedback, setNewFeedback] = useState("")
  const [isAnonymous, setIsAnonymous] = useState(false)

  const [isScrollingDown, setIsScrollingDown] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsScrollingDown(true)
      } else {
        setIsScrollingDown(false)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  const todayMeetings = [
    {
      id: 1,
      title: "Долоо хоногийн үнэлгээний уулзалт",
      time: "09:00 - 10:00",
      location: "Хурлын танхим А",
      attendees: ["Энхтуяа Төмөр", "Дашдорж Амарсайхан"],
      type: "Үнэлгээ",
    },
    {
      id: 2,
      title: "Хөгжлийн төлөвлөгөөний хэлэлцүүлэг",
      time: "14:00 - 15:30",
      location: "Zoom",
      attendees: ["Батбаяр Дорж", "Энхтуяа Төмөр"],
      type: "Хөгжил",
    },
    {
      id: 3,
      title: "Багийн гүйцэтгэлийн тойм",
      time: "16:00 - 17:00",
      location: "Хурлын танхим Б",
      attendees: ["IT баг"],
      type: "Тойм",
    },
  ]

  const feedbackMessages = [
    {
      id: 1,
      message: "Техникийн чадвар сайн боловч харилцааны талаар илүү анхаарах хэрэгтэй.",
      author: "Нэрээ нуусан",
      time: "2 цагийн өмнө",
      type: "constructive",
    },
    {
      id: 2,
      message: "Багийн ажилд идэвхтэй оролцдог, шинэ санаануудыг дэмждэг.",
      author: "Хамт ажилтан",
      time: "5 цагийн өмнө",
      type: "positive",
    },
    {
      id: 3,
      message: "Цаг хугацааны менежмент сайжруулах хэрэгтэй. Уулзалтанд хоцордог.",
      author: "Нэрээ нуусан",
      time: "1 өдрийн өмнө",
      type: "constructive",
    },
    {
      id: 4,
      message: "Шинэ технологи суралцах хүсэл эрмэлзэл өндөр, багт сайн нөлөө үзүүлдэг.",
      author: "Дарга",
      time: "2 өдрийн өмнө",
      type: "positive",
    },
  ]

  const handleSubmitFeedback = () => {
    if (newFeedback.trim()) {
      // Here you would typically send to backend
      console.log("New feedback:", { message: newFeedback, anonymous: isAnonymous })
      setNewFeedback("")
    }
  }

  const renderContent = () => {
    switch (activeView) {
      case "assessment":
        return (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <h2 className="text-lg font-semibold">Боломжтой үнэлгээнүүд</h2>
              <p className="text-sm text-muted-foreground">Үнэлгээ бөглөх хүмүүсийн жагсаалт</p>
            </div>

            <div className="space-y-3">
              <Card className="border-l-4 border-l-destructive">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-muted text-sm">ДА</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-base">Дашдорж Амарсайхан</CardTitle>
                        <CardDescription className="text-xs">Хамт ажилтан • IT хэлтэс</CardDescription>
                      </div>
                    </div>
                    <Badge variant="destructive" className="text-xs">
                      1 хоног үлдсэн
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-muted-foreground">
                      <p>Үнэлгээний төрөл: Хамт ажилтны үнэлгээ</p>
                      <p>Эхлэх огноо: 2024.03.15</p>
                    </div>
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      Үнэлгээ бөглөх
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-amber-500">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-muted text-sm">ЭТ</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-base">Энхтуяа Төмөр</CardTitle>
                        <CardDescription className="text-xs">Дарга • IT хэлтэс</CardDescription>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-amber-600 border-amber-600 text-xs">
                      2 хоног үлдсэн
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-muted-foreground">
                      <p>Үнэлгээний төрөл: Дарга үнэлгээ</p>
                      <p>Эхлэх огноо: 2024.03.16</p>
                    </div>
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      Үнэлгээ бөглөх
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-500">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-muted text-sm">БО</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-base">Болдбаатар Очир</CardTitle>
                        <CardDescription className="text-xs">Хамт ажилтан • Маркетинг хэлтэс</CardDescription>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-700 text-xs">5 хоног үлдсэн</Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-muted-foreground">
                      <p>Үнэлгээний төрөл: Хамт ажилтны үнэлгээ</p>
                      <p>Эхлэх огноо: 2024.03.18</p>
                    </div>
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      Үнэлгээ бөглөх
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <BarChart3 className="h-4 w-4 text-primary" />
                  Үнэлгээний статистик
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <p className="text-lg font-bold text-green-600">5</p>
                    <p className="text-xs text-muted-foreground">Дууссан</p>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <p className="text-lg font-bold text-amber-600">3</p>
                    <p className="text-xs text-muted-foreground">Хүлээгдэж буй</p>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <p className="text-lg font-bold text-blue-600">2</p>
                    <p className="text-xs text-muted-foreground">Шинэ</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "meeting":
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Calendar className="h-4 w-4 text-primary" />
                  Өнөөдрийн уулзалтууд
                </CardTitle>
                <CardDescription className="text-xs">
                  {new Date().toLocaleDateString("mn-MN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {todayMeetings.map((meeting) => (
                  <div key={meeting.id} className="p-3 border border-border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-sm mb-1">{meeting.title}</h4>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                          <Clock className="h-3 w-3" />
                          <span>{meeting.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                          <MapPin className="h-3 w-3" />
                          <span>{meeting.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Users className="h-3 w-3" />
                          <span>{meeting.attendees.join(", ")}</span>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          meeting.type === "Үнэлгээ"
                            ? "border-primary text-primary"
                            : meeting.type === "Хөгжил"
                              ? "border-green-500 text-green-600"
                              : "border-amber-500 text-amber-600"
                        }`}
                      >
                        {meeting.type}
                      </Badge>
                    </div>
                    <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-xs">
                      Уулзалтанд нэгдэх
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Маргаашийн уулзалтууд</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="p-3 border border-border rounded-lg">
                  <h4 className="font-medium text-sm mb-1">Сарын эцсийн үнэлгээний хурал</h4>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                    <Clock className="h-4 w-4" />
                    <span>10:00 - 12:00</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>Том хурлын танхим</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "feedback":
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <MessageSquare className="h-4 w-4 text-primary" />
                  Санал хүсэлт бичих
                </CardTitle>
                <CardDescription className="text-xs">Хамт ажилтнуудад санал, зөвлөмж өгөх</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-3">
                  <Textarea
                    placeholder="Санал хүсэлтээ энд бичнэ үү... (Жишээ: Техникийн чадвар сайн боловч харилцааны талаар илүү анхаарах хэрэгтэй.)"
                    value={newFeedback}
                    onChange={(e) => setNewFeedback(e.target.value)}
                    className="text-xs"
                    rows={3}
                  />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="anonymous"
                        checked={isAnonymous}
                        onChange={(e) => setIsAnonymous(e.target.checked)}
                        className="rounded"
                      />
                      <Label htmlFor="anonymous" className="text-xs">
                        Нэрээ нуух
                      </Label>
                    </div>

                    <Button
                      size="sm"
                      onClick={handleSubmitFeedback}
                      disabled={!newFeedback.trim()}
                      className="bg-primary hover:bg-primary/90"
                    >
                      <Send className="h-3 w-3 mr-1" />
                      Илгээх
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Сүүлийн санал хүсэлтүүд</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {feedbackMessages.map((feedback) => (
                  <div
                    key={feedback.id}
                    className={`p-3 rounded-lg border ${
                      feedback.type === "positive" ? "border-green-200 bg-green-50" : "border-amber-200 bg-amber-50"
                    }`}
                  >
                    <p className="text-xs mb-2">"{feedback.message}"</p>
                    <div className="text-xs text-muted-foreground">
                      <span className="font-medium">{feedback.author}</span> • {feedback.time}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )

      default:
        return (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-4">
              <TabsTrigger value="overview" className="text-xs">
                Ерөнхий
              </TabsTrigger>
              <TabsTrigger value="reports" className="text-xs">
                Тайлан
              </TabsTrigger>
              <TabsTrigger value="development" className="text-xs">
                Хөгжил
              </TabsTrigger>
              <TabsTrigger value="feedback" className="text-xs">
                Санал
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-3">
                    <div className="text-center">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Нийт үнэлгээ</p>
                      <p className="text-xl font-bold text-primary">4.2</p>
                      <div className="flex items-center justify-center gap-1 text-xs text-green-600">
                        <ArrowUp className="h-3 w-3" />
                        +0.1
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-accent">
                  <CardContent className="p-3">
                    <div className="text-center">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Зорилго</p>
                      <p className="text-xl font-bold text-accent">3/6</p>
                      <div className="flex items-center justify-center gap-1 text-xs text-amber-600">
                        <Clock className="h-3 w-3" />2 хоног
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                  <CardContent className="p-3">
                    <div className="text-center">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Санал</p>
                      <p className="text-xl font-bold text-green-600">32</p>
                      <div className="flex items-center justify-center gap-1 text-xs text-green-600">
                        <ArrowUp className="h-3 w-3" />
                        +8
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500">
                  <CardContent className="p-3">
                    <div className="text-center">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Хөгжлийн оноо</p>
                      <p className="text-xl font-bold text-purple-600">87%</p>
                      <div className="flex items-center justify-center gap-1 text-xs text-purple-600">
                        <Star className="h-3 w-3" />
                        Дээд
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Activity className="h-4 w-4 text-primary" />
                    Сүүлийн үйл ажиллагаа
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/30">
                    <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Б.Амарсайхан үнэлгээ бөглөлөө</p>
                      <p className="text-xs text-muted-foreground">2 цаг өмнө</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/30">
                    <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Шинэ зорилго нэмэгдлээ</p>
                      <p className="text-xs text-muted-foreground">1 өдөр өмнө</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/30">
                    <div className="h-2 w-2 bg-orange-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Уулзалт товлогдлоо</p>
                      <p className="text-xs text-muted-foreground">2 өдөр өмнө</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    Энэ сарын ахиц
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Үнэлгээний явц</span>
                      <span className="font-medium">75%</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Зорилгын биелэлт</span>
                      <span className="font-medium">50%</span>
                    </div>
                    <Progress value={50} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Хөгжлийн төлөвлөгөө</span>
                      <span className="font-medium">87%</span>
                    </div>
                    <Progress value={87} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <BarChart3 className="h-4 w-4 text-primary" />
                    Чадварын үнэлгээ
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Өөрийн, хамт ажилтан, дарга нарын үнэлгээний харьцуулалт
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={competencyData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" className="text-xs" />
                        <PolarRadiusAxis angle={90} domain={[0, 100]} className="text-xs" />
                        <Radar
                          name="Өөрийн үнэлгээ"
                          dataKey="A"
                          stroke="#0ea5e9"
                          fill="#0ea5e9"
                          fillOpacity={0.1}
                          strokeWidth={2}
                        />
                        <Radar
                          name="Хамт ажилтан"
                          dataKey="B"
                          stroke="#10b981"
                          fill="#10b981"
                          fillOpacity={0.1}
                          strokeWidth={2}
                        />
                        <Radar
                          name="Дарга"
                          dataKey="C"
                          stroke="#f59e0b"
                          fill="#f59e0b"
                          fillOpacity={0.1}
                          strokeWidth={2}
                        />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-4 mt-3 text-xs">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-sky-500 rounded-full"></div>
                      <span>Өөрийн</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Хамт ажилтан</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                      <span>Дарга</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Гүйцэтгэлийн чиг хандлага</CardTitle>
                  <CardDescription className="text-xs">Сүүлийн 4 улирлын үнэлгээний өөрчлөлт</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={trendData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="quarter" className="text-xs" />
                        <YAxis domain={[3.5, 4.5]} className="text-xs" />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="score"
                          stroke="#0ea5e9"
                          strokeWidth={2}
                          dot={{ fill: "#0ea5e9", strokeWidth: 2, r: 3 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Зорилгын биелэлт</CardTitle>
                  <CardDescription className="text-xs">Тавигдсан зорилгуудын төлөв байдал</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={goalData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {goalData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-3 mt-3 text-xs">
                    {goalData.map((item, index) => (
                      <div key={index} className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span>
                          {item.name} ({item.value})
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="development" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <BookOpen className="h-4 w-4 text-primary" />
                    Хөгжлийн төлөвлөгөө
                  </CardTitle>
                  <CardDescription className="text-xs">2024 оны хувийн хөгжлийн зорилго</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-3">
                    <div className="p-3 border border-border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">React Native суралцах</h4>
                        <Badge className="bg-green-100 text-green-700 text-xs">Дууссан</Badge>
                      </div>
                      <Progress value={100} className="h-2 mb-2" />
                      <div className="text-xs text-muted-foreground">Дууссан: 2024.03.20</div>
                    </div>

                    <div className="p-3 border border-border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">AWS сертификат</h4>
                        <Badge variant="outline" className="text-amber-600 border-amber-600 text-xs">
                          65%
                        </Badge>
                      </div>
                      <Progress value={65} className="h-2 mb-2" />
                      <div className="text-xs text-muted-foreground">Дуусах: 2024.04.30</div>
                    </div>

                    <div className="p-3 border border-border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">Удирдлагын сургалт</h4>
                        <Badge variant="outline" className="text-blue-600 border-blue-600 text-xs">
                          Төлөвлөгдсөн
                        </Badge>
                      </div>
                      <Progress value={0} className="h-2 mb-2" />
                      <div className="text-xs text-muted-foreground">Эхлэх: 2024.05.01</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="feedback" className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <MessageSquare className="h-4 w-4 text-primary" />
                    Санал хүсэлтийн хураангуй
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {feedbackData.map((item, index) => (
                      <div key={index} className="text-center p-3 border border-border rounded-lg">
                        <div
                          className="text-lg font-bold mb-1"
                          style={{
                            color:
                              item.category === "Эерэг"
                                ? "#10b981"
                                : item.category === "Сайжруулах"
                                  ? "#f59e0b"
                                  : "#ef4444",
                          }}
                        >
                          {item.count}
                        </div>
                        <div className="text-xs font-medium">{item.category}</div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">Сүүлийн санал хүсэлтүүд</h4>
                    <div className="space-y-2">
                      <div className="p-3 border border-green-200 bg-green-50 rounded-lg">
                        <p className="text-xs mb-2">"Батбаяр маш сайн хамтран ажилладаг, шинэ санаануудыг дэмждэг."</p>
                        <div className="text-xs text-muted-foreground">Дашдорж Амарсайхан • 3 хоногийн өмнө</div>
                      </div>

                      <div className="p-3 border border-amber-200 bg-amber-50 rounded-lg">
                        <p className="text-xs mb-2">
                          "Техникийн чадвар сайн боловч харилцааны талаар илүү анхаарах хэрэгтэй."
                        </p>
                        <div className="text-xs text-muted-foreground">Энхтуяа Төмөр • 1 долоо хоногийн өмнө</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border px-3 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src="/professional-employee-headshot.png" alt="Profile" />
              <AvatarFallback className="bg-primary text-primary-foreground text-sm">БД</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="font-semibold text-base text-card-foreground">Батбаяр Дорж</h1>
              <p className="text-xs text-muted-foreground">IT хэлтэс • EMP-2024-001</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              className="relative h-8 w-8 p-0"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs bg-destructive">
                5
              </Badge>
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setShowSettings(!showSettings)}>
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {activeView === "assessment" && (
          <div className="space-y-4">
            {!showAssessmentForm ? (
              <>
                <div className="text-center py-2">
                  <h2 className="text-lg font-semibold">Боломжтой үнэлгээнүүд</h2>
                  <p className="text-sm text-muted-foreground">Доорх хүмүүсийг үнэлнэ үү</p>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      name: "Б.Амарсайхан",
                      position: "Ахлах програмист",
                      department: "IT хэлтэс",
                      deadline: "2024-01-15",
                      type: "360° үнэлгээ",
                    },
                    {
                      name: "Д.Батбаяр",
                      position: "Борлуулалтын менежер",
                      department: "Борлуулалт",
                      deadline: "2024-01-18",
                      type: "Хамтрагчийн үнэлгээ",
                    },
                    {
                      name: "С.Оюунчимэг",
                      position: "HR мэргэжилтэн",
                      department: "Хүний нөөц",
                      deadline: "2024-01-20",
                      type: "Удирдлагын үнэлгээ",
                    },
                  ].map((person, index) => (
                    <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                              <User className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <h3 className="font-medium text-sm">{person.name}</h3>
                              <p className="text-xs text-muted-foreground">{person.position}</p>
                              <p className="text-xs text-muted-foreground">{person.department}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant="outline" className="text-xs mb-1">
                              {person.type}
                            </Badge>
                            <p className="text-xs text-muted-foreground">Хугацаа: {person.deadline}</p>
                            <Button
                              size="sm"
                              className="mt-2 text-xs"
                              onClick={() => {
                                setSelectedAssessment(person)
                                setShowAssessmentForm(true)
                              }}
                            >
                              Үнэлгээ бөглөх
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-4 mt-6">
                <div className="flex items-center gap-2 mb-4">
                  <Button variant="ghost" size="sm" onClick={() => setShowAssessmentForm(false)}>
                    <ArrowLeft className="h-4 w-4 mr-1" />
                    Буцах
                  </Button>
                  <div>
                    <h2 className="font-semibold">{selectedAssessment?.name} - Үнэлгээ</h2>
                    <p className="text-sm text-muted-foreground">{selectedAssessment?.type}</p>
                  </div>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Үнэлгээний маягт</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {[
                      "Удирдлагын чадвар",
                      "Харилцааны ур чадвар",
                      "Багаар ажиллах чадвар",
                      "Асуудал шийдвэрлэх чадвар",
                      "Техникийн мэдлэг",
                    ].map((skill, index) => (
                      <div key={index} className="space-y-2">
                        <label className="text-sm font-medium">{skill}</label>
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((rating) => (
                            <Button key={rating} variant="outline" size="sm" className="h-8 w-8 p-0 bg-transparent">
                              {rating}
                            </Button>
                          ))}
                        </div>
                      </div>
                    ))}

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Нэмэлт тайлбар</label>
                      <textarea
                        className="w-full p-2 border rounded-md text-sm"
                        rows={3}
                        placeholder="Энд тайлбар бичнэ үү..."
                      />
                    </div>

                    <Button className="w-full">Үнэлгээ илгээх</Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        )}

        {activeView === "meeting" && (
          <div className="space-y-4">
            <div className="text-center py-2">
              <h2 className="text-lg font-semibold">Өнөөдрийн уулзалтууд</h2>
              <p className="text-sm text-muted-foreground">Товлогдсон уулзалтууд</p>
            </div>

            <div className="space-y-3">
              {[
                {
                  title: "Долоо хоногийн хурал",
                  time: "09:00 - 10:00",
                  location: "Хурлын танхим А",
                  attendees: 8,
                  status: "Эхэлсэн",
                  canJoin: true,
                },
                {
                  title: "Төслийн хэлэлцүүлэг",
                  time: "14:00 - 15:30",
                  location: "Zoom",
                  attendees: 12,
                  status: "Удахгүй",
                  canJoin: false,
                },
                {
                  title: "1:1 уулзалт",
                  time: "16:00 - 16:30",
                  location: "Оффис",
                  attendees: 2,
                  status: "Товлогдсон",
                  canJoin: false,
                },
              ].map((meeting, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-sm">{meeting.title}</h3>
                        <p className="text-xs text-muted-foreground">{meeting.time}</p>
                        <p className="text-xs text-muted-foreground">{meeting.location}</p>
                        <p className="text-xs text-muted-foreground">{meeting.attendees} оролцогч</p>
                      </div>
                      <div className="text-right space-y-2">
                        <Badge variant={meeting.status === "Эхэлсэн" ? "default" : "outline"} className="text-xs">
                          {meeting.status}
                        </Badge>
                        <Button
                          size="sm"
                          className="text-xs w-full"
                          disabled={!meeting.canJoin}
                          onClick={() => {
                            if (meeting.canJoin) {
                              alert(`${meeting.title} уулзалтанд нэгдэж байна...`)
                            }
                          }}
                        >
                          {meeting.canJoin ? "Нэгдэх" : "Хүлээх"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {showSettings && (
          <div className="absolute right-3 top-16 w-64 bg-card border border-border rounded-lg shadow-lg z-20">
            <div className="p-3 border-b border-border">
              <h3 className="font-semibold text-sm">Тохиргоо</h3>
            </div>
            <div className="p-2">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-xs"
                onClick={() => {
                  setSettingsPage("profile")
                  setShowSettings(false)
                }}
              >
                <User className="h-4 w-4 mr-2" />
                Профайл засах
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-xs"
                onClick={() => {
                  setSettingsPage("notifications")
                  setShowSettings(false)
                }}
              >
                <Bell className="h-4 w-4 mr-2" />
                Мэдэгдлийн тохиргоо
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-xs"
                onClick={() => {
                  setSettingsPage("general")
                  setShowSettings(false)
                }}
              >
                <Settings className="h-4 w-4 mr-2" />
                Ерөнхий тохиргоо
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-xs"
                onClick={() => {
                  setSettingsPage("help")
                  setShowSettings(false)
                }}
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Тусламж
              </Button>
            </div>
          </div>
        )}

        {settingsPage && (
          <div className="fixed inset-0 bg-black/50 z-30 flex items-center justify-center p-4">
            <div className="bg-card rounded-lg w-full max-w-md max-h-[80vh] overflow-y-auto">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h2 className="font-semibold">
                  {settingsPage === "profile" && "Профайл засах"}
                  {settingsPage === "notifications" && "Мэдэгдлийн тохиргоо"}
                  {settingsPage === "general" && "Ерөнхий тохиргоо"}
                  {settingsPage === "help" && "Тусламж"}
                </h2>
                <Button variant="ghost" size="sm" onClick={() => setSettingsPage("")}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="p-4">
                {settingsPage === "profile" && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="h-20 w-20 bg-primary/10 rounded-full mx-auto mb-3 flex items-center justify-center">
                        <User className="h-8 w-8 text-primary" />
                      </div>
                      <Button variant="outline" size="sm">
                        Зураг солих
                      </Button>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium">Нэр</label>
                        <input className="w-full p-2 border rounded-md text-sm mt-1" defaultValue="Б.Батбаяр" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">И-мэйл</label>
                        <input
                          className="w-full p-2 border rounded-md text-sm mt-1"
                          defaultValue="batbayar@company.mn"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Албан тушаал</label>
                        <input className="w-full p-2 border rounded-md text-sm mt-1" defaultValue="Ахлах програмист" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Хэлтэс</label>
                        <input className="w-full p-2 border rounded-md text-sm mt-1" defaultValue="IT хэлтэс" />
                      </div>
                    </div>
                    <Button className="w-full">Хадгалах</Button>
                  </div>
                )}

                {settingsPage === "notifications" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">И-мэйл мэдэгдэл</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Шинэ үнэлгээний мэдэгдэл</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Уулзалтын сануулга</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Зорилгын мэдэгдэл</span>
                      <input type="checkbox" className="rounded" />
                    </div>
                    <Button className="w-full">Хадгалах</Button>
                  </div>
                )}

                {settingsPage === "general" && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Хэл</label>
                      <select className="w-full p-2 border rounded-md text-sm mt-1">
                        <option>Монгол</option>
                        <option>English</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Цагийн бүс</label>
                      <select className="w-full p-2 border rounded-md text-sm mt-1">
                        <option>Улаанбаатар (UTC+8)</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Харанхуй горим</span>
                      <input type="checkbox" className="rounded" />
                    </div>
                    <Button className="w-full">Хадгалах</Button>
                  </div>
                )}

                {settingsPage === "help" && (
                  <div className="space-y-4">
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Тусламжийн төв
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <FileText className="h-4 w-4 mr-2" />
                        Хэрэглэгчийн гарын авлага
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Mail className="h-4 w-4 mr-2" />
                        Холбоо барих
                      </Button>
                    </div>
                    <div className="text-center pt-4 border-t">
                      <p className="text-xs text-muted-foreground">Хувилбар 1.0.0</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="px-3 py-4 space-y-4">{renderContent()}</main>

      {/* Bottom Navigation - Made smaller and added scroll hide/show functionality */}
      <div
        className={`fixed bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background/95 to-background/80 backdrop-blur-md border-t border-border/30 p-2 shadow-2xl z-50 transition-transform duration-300 ease-in-out ${
          isScrollingDown ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="max-w-md mx-auto">
          <div className="grid grid-cols-4 gap-1">
            <Button
              variant="ghost"
              className={`h-12 flex flex-col gap-1 rounded-xl transition-all duration-300 ease-out relative overflow-hidden ${
                activeView === "home"
                  ? "bg-gradient-to-b from-primary/15 to-primary/5 text-primary border border-primary/30 shadow-lg scale-105"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/40 hover:scale-102"
              }`}
              onClick={() => {
                setActiveView("home")
                setShowAssessmentForm(false)
                setSelectedAssessment(null)
                setSettingsPage("")
              }}
            >
              <div
                className={`p-1.5 rounded-lg transition-all duration-300 ${
                  activeView === "home" ? "bg-primary/20 shadow-sm" : "hover:bg-muted/60"
                }`}
              >
                <Home
                  className={`h-4 w-4 transition-all duration-300 ${activeView === "home" ? "scale-110 drop-shadow-sm" : ""}`}
                />
              </div>
              <span
                className={`text-xs font-medium transition-all duration-300 ${
                  activeView === "home" ? "text-primary" : ""
                }`}
              >
                Нүүр
              </span>
              {activeView === "home" && (
                <div className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-primary/50 via-primary to-primary/50 rounded-full shadow-sm" />
              )}
            </Button>

            <Button
              variant="ghost"
              className={`h-12 flex flex-col gap-1 rounded-xl transition-all duration-300 ease-out relative overflow-hidden ${
                activeView === "assessment"
                  ? "bg-gradient-to-b from-primary/15 to-primary/5 text-primary border border-primary/30 shadow-lg scale-105"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/40 hover:scale-102"
              }`}
              onClick={() => {
                setActiveView("assessment")
                setShowAssessmentForm(false)
                setSelectedAssessment(null)
                setSettingsPage("")
              }}
            >
              <div
                className={`p-1.5 rounded-lg transition-all duration-300 ${
                  activeView === "assessment" ? "bg-primary/20 shadow-sm" : "hover:bg-muted/60"
                }`}
              >
                <User
                  className={`h-4 w-4 transition-all duration-300 ${activeView === "assessment" ? "scale-110 drop-shadow-sm" : ""}`}
                />
              </div>
              <span
                className={`text-xs font-medium transition-all duration-300 ${
                  activeView === "assessment" ? "text-primary" : ""
                }`}
              >
                Үнэлгээ
              </span>
              {activeView === "assessment" && (
                <div className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-primary/50 via-primary to-primary/50 rounded-full shadow-sm" />
              )}
            </Button>

            <Button
              variant="ghost"
              className={`h-12 flex flex-col gap-1 rounded-xl transition-all duration-300 ease-out relative overflow-hidden ${
                activeView === "meeting"
                  ? "bg-gradient-to-b from-primary/15 to-primary/5 text-primary border border-primary/30 shadow-lg scale-105"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/40 hover:scale-102"
              }`}
              onClick={() => {
                setActiveView("meeting")
                setShowAssessmentForm(false)
                setSelectedAssessment(null)
                setSettingsPage("")
              }}
            >
              <div
                className={`p-1.5 rounded-lg transition-all duration-300 ${
                  activeView === "meeting" ? "bg-primary/20 shadow-sm" : "hover:bg-muted/60"
                }`}
              >
                <Calendar
                  className={`h-4 w-4 transition-all duration-300 ${activeView === "meeting" ? "scale-110 drop-shadow-sm" : ""}`}
                />
              </div>
              <span
                className={`text-xs font-medium transition-all duration-300 ${
                  activeView === "meeting" ? "text-primary" : ""
                }`}
              >
                Уулзалт
              </span>
              <Badge className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs bg-gradient-to-r from-amber-500 to-orange-500 text-white border-2 border-background shadow-lg animate-pulse">
                3
              </Badge>
              {activeView === "meeting" && (
                <div className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-primary/50 via-primary to-primary/50 rounded-full shadow-sm" />
              )}
            </Button>

            <Button
              variant="ghost"
              className={`h-12 flex flex-col gap-1 rounded-xl transition-all duration-300 ease-out relative overflow-hidden ${
                activeView === "feedback"
                  ? "bg-gradient-to-b from-primary/15 to-primary/5 text-primary border border-primary/30 shadow-lg scale-105"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/40 hover:scale-102"
              }`}
              onClick={() => {
                setActiveView("feedback")
                setShowAssessmentForm(false)
                setSelectedAssessment(null)
                setSettingsPage("")
              }}
            >
              <div
                className={`p-1.5 rounded-lg transition-all duration-300 ${
                  activeView === "feedback" ? "bg-primary/20 shadow-sm" : "hover:bg-muted/60"
                }`}
              >
                <MessageSquare
                  className={`h-4 w-4 transition-all duration-300 ${activeView === "feedback" ? "scale-110 drop-shadow-sm" : ""}`}
                />
              </div>
              <span
                className={`text-xs font-medium transition-all duration-300 ${
                  activeView === "feedback" ? "text-primary" : ""
                }`}
              >
                Санал
              </span>
              <Badge className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-2 border-background shadow-lg animate-pulse">
                2
              </Badge>
              {activeView === "feedback" && (
                <div className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-primary/50 via-primary to-primary/50 rounded-full shadow-sm" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
