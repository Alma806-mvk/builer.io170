import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Sparkles,
  TrendingUp,
  Users,
  Eye,
  Calendar,
  BarChart3,
  Zap,
  Target,
  Award,
  Clock,
  Plus,
  Play,
  Image,
  MessageSquare,
  Share2,
  Palette,
  Search,
  Bell,
  Settings,
  HelpCircle,
  Rocket,
  Star,
  ArrowRight,
  Activity,
  Globe,
  Timer,
  Edit3,
  CheckCircle,
  User,
  Heart,
  Video,
  Mic,
  Coffee,
  PauseCircle,
  SkipForward,
  RotateCcw,
  StickyNote,
  Trash2,
  CheckSquare,
  Square,
  BookOpen,
  Lightbulb,
  Flame,
  Brain,
  Workflow,
} from "lucide-react";

// Import our world-class components
import {
  Button,
  Card,
  StatCard,
  QuickActionCard,
  ProgressBar,
  TabHeader,
  GradientText,
  Badge,
} from "./ui/WorldClassComponents";

interface ProjectStats {
  totalProjects: number;
  activeProjects: number;
  completedToday: number;
  totalViews: number;
  engagement: number;
  growth: number;
}

interface RecentActivity {
  id: string;
  type: "content" | "analytics" | "strategy" | "thumbnail";
  title: string;
  timestamp: Date;
  platform: string;
  status: "completed" | "in_progress" | "draft";
  performance?: number;
}

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  action: () => void;
  badge?: string;
  popular?: boolean;
}

interface TimerSession {
  type: 'focus' | 'break';
  duration: number;
  label: string;
}

interface DailyGoal {
  id: string;
  title: string;
  current: number;
  target: number;
  color: string;
  icon: React.ReactNode;
}

interface QuickNote {
  id: string;
  text: string;
  timestamp: Date;
  color: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  category: string;
  unlocked: boolean;
  icon: React.ReactNode;
}

interface NotificationItem {
  id: string;
  type: 'success' | 'warning' | 'info' | 'trend';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  action?: () => void;
}

interface StudioHubWorldClassProps {
  onNavigateToTab?: (tab: string) => void;
  onCreateContent?: (type: string) => void;
  userPlan?: string;
  userName?: string;
  user?: any;
}

const StudioHubWorldClass: React.FC<StudioHubWorldClassProps> = ({
  onNavigateToTab,
  onCreateContent,
  userPlan = "free",
  userName = "Creator",
  user,
}) => {
  const [activeInsight, setActiveInsight] = useState<"overview" | "performance" | "trends" | "goals">("overview");

  // Focus Timer State
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(25);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [currentSession, setCurrentSession] = useState<TimerSession>({ type: 'focus', duration: 25, label: 'Focus Time' });
  const [timerPreset, setTimerPreset] = useState<'pomodoro' | 'deep' | 'quick' | 'flow'>('pomodoro');

  // Quick Notes State
  const [quickNotes, setQuickNotes] = useState<QuickNote[]>([]);
  const [newNoteText, setNewNoteText] = useState('');
  const [showNotesPanel, setShowNotesPanel] = useState(false);

  // Daily Goals State
  const [dailyGoals, setDailyGoals] = useState<DailyGoal[]>([]);

  // Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Achievements State
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  // Mock project stats
  const projectStats: ProjectStats = {
    totalProjects: 127,
    activeProjects: 8,
    completedToday: 3,
    totalViews: 284000,
    engagement: 6.8,
    growth: 24.5,
  };

  // Mock recent activity
  const recentActivity: RecentActivity[] = [
    {
      id: "1",
      type: "content",
      title: "10 AI Tools for Content Creation",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      platform: "YouTube",
      status: "completed",
      performance: 92,
    },
    {
      id: "2",
      type: "analytics",
      title: "Channel Performance Analysis",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      platform: "Multi-Platform",
      status: "completed",
      performance: 88,
    },
    {
      id: "3",
      type: "thumbnail",
      title: "Tech Review Thumbnail Set",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      platform: "YouTube",
      status: "in_progress",
    },
    {
      id: "4",
      type: "strategy",
      title: "Q2 Content Strategy",
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      platform: "Multi-Platform",
      status: "draft",
    },
  ];

  // Initialize preserved features
  useEffect(() => {
    // Load saved data from localStorage
    const savedNotes = localStorage.getItem('studioHub:quickNotes');
    if (savedNotes) {
      setQuickNotes(JSON.parse(savedNotes));
    }

    const savedGoals = localStorage.getItem('studioHub:progressGoals');
    if (savedGoals) {
      setDailyGoals(JSON.parse(savedGoals));
    } else {
      // Initialize default goals
      setDailyGoals([
        { id: '1', title: 'Content Created', current: 2, target: 5, color: 'var(--brand-primary)', icon: <MessageSquare className="w-4 h-4" /> },
        { id: '2', title: 'Focus Sessions', current: 3, target: 8, color: 'var(--color-success)', icon: <Timer className="w-4 h-4" /> },
        { id: '3', title: 'Analytics Reviews', current: 1, target: 3, color: 'var(--brand-secondary)', icon: <BarChart3 className="w-4 h-4" /> },
        { id: '4', title: 'Strategy Updates', current: 0, target: 2, color: 'var(--color-warning)', icon: <Target className="w-4 h-4" /> },
      ]);
    }

    // Initialize achievements
    setAchievements([
      { id: '1', title: 'Content Creator', description: 'Create 100 pieces of content', progress: 67, target: 100, category: 'productivity', unlocked: false, icon: <Edit3 className="w-4 h-4" /> },
      { id: '2', title: 'Focus Master', description: 'Complete 50 focus sessions', progress: 32, target: 50, category: 'productivity', unlocked: false, icon: <Timer className="w-4 h-4" /> },
      { id: '3', title: 'Analytics Pro', description: 'Analyze 25 performance reports', progress: 18, target: 25, category: 'analytics', unlocked: false, icon: <BarChart3 className="w-4 h-4" /> },
      { id: '4', title: 'Viral Content', description: 'Reach 1M total views', progress: 284000, target: 1000000, category: 'growth', unlocked: false, icon: <TrendingUp className="w-4 h-4" /> },
    ]);

    // Initialize sample notifications
    setNotifications([
      { id: '1', type: 'success', title: 'Content Performance', message: 'Your latest video gained 15K views in 24 hours!', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), read: false },
      { id: '2', type: 'trend', title: 'Trending Topic', message: '"AI productivity" is trending +156% this week', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), read: false },
      { id: '3', type: 'warning', title: 'Credits Low', message: 'You have 5 credits remaining', timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), read: true },
    ]);
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('studioHub:quickNotes', JSON.stringify(quickNotes));
  }, [quickNotes]);

  useEffect(() => {
    localStorage.setItem('studioHub:progressGoals', JSON.stringify(dailyGoals));
  }, [dailyGoals]);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isTimerActive) {
      interval = setInterval(() => {
        if (timerSeconds > 0) {
          setTimerSeconds(timerSeconds - 1);
        } else if (timerMinutes > 0) {
          setTimerMinutes(timerMinutes - 1);
          setTimerSeconds(59);
        } else {
          // Timer completed
          setIsTimerActive(false);
          setTimerMinutes(currentSession.duration);
          setTimerSeconds(0);

          // Switch session type
          if (currentSession.type === 'focus') {
            setCurrentSession({ type: 'break', duration: 5, label: 'Break Time' });
            setTimerMinutes(5);
          } else {
            setCurrentSession({ type: 'focus', duration: 25, label: 'Focus Time' });
            setTimerMinutes(25);
          }
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerActive, timerMinutes, timerSeconds, currentSession]);

  // Quick actions configuration
  const quickActions: QuickAction[] = [
    {
      id: "generator",
      title: "AI Content Generator",
      description: "Create engaging content with AI assistance",
      icon: <Sparkles />,
      color: "var(--brand-primary)",
      action: () => onNavigateToTab?.("generator"),
      badge: "Most Popular",
      popular: true,
    },
    {
      id: "thumbnails",
      title: "Thumbnail Studio",
      description: "Design eye-catching video thumbnails",
      icon: <Image />,
      color: "var(--brand-secondary)",
      action: () => onNavigateToTab?.("thumbnailMaker"),
      badge: "New Features",
    },
    {
      id: "trends",
      title: "Trend Analysis",
      description: "Discover trending topics and opportunities",
      icon: <TrendingUp />,
      color: "var(--color-success)",
      action: () => onNavigateToTab?.("trends"),
    },
    {
      id: "analytics",
      title: "YouTube Analytics",
      description: "Deep dive into channel performance",
      icon: <BarChart3 />,
      color: "#ef4444",
      action: () => onNavigateToTab?.("youtubeStats"),
    },
    {
      id: "strategy",
      title: "Content Strategy",
      description: "Plan your content roadmap",
      icon: <Target />,
      color: "var(--accent-cyan)",
      action: () => onNavigateToTab?.("strategy"),
    },
    {
      id: "calendar",
      title: "Content Calendar",
      description: "Schedule and organize your content",
      icon: <Calendar />,
      color: "var(--color-warning)",
      action: () => onNavigateToTab?.("calendar"),
    },
  ];

  const formatTimeAgo = (date: Date) => {
    const diffInHours = Math.floor((Date.now() - date.getTime()) / (60 * 60 * 1000));
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "var(--color-success)";
      case "in_progress": return "var(--color-warning)";
      case "draft": return "var(--text-tertiary)";
      default: return "var(--text-tertiary)";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "content": return <MessageSquare className="w-4 h-4" />;
      case "analytics": return <BarChart3 className="w-4 h-4" />;
      case "strategy": return <Target className="w-4 h-4" />;
      case "thumbnail": return <Image className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  // Helper functions for preserved features
  const addQuickNote = () => {
    if (newNoteText.trim()) {
      const newNote: QuickNote = {
        id: Date.now().toString(),
        text: newNoteText.trim(),
        timestamp: new Date(),
        color: '#3b82f6'
      };
      setQuickNotes([newNote, ...quickNotes]);
      setNewNoteText('');
    }
  };

  const deleteNote = (id: string) => {
    setQuickNotes(quickNotes.filter(note => note.id !== id));
  };

  const updateGoalProgress = (goalId: string, increment: number) => {
    setDailyGoals(goals => goals.map(goal =>
      goal.id === goalId
        ? { ...goal, current: Math.max(0, Math.min(goal.target, goal.current + increment)) }
        : goal
    ));
  };

  const startTimer = (preset: typeof timerPreset) => {
    const presets = {
      pomodoro: { type: 'focus' as const, duration: 25, label: 'Pomodoro Focus' },
      deep: { type: 'focus' as const, duration: 90, label: 'Deep Work' },
      quick: { type: 'focus' as const, duration: 15, label: 'Quick Session' },
      flow: { type: 'focus' as const, duration: 45, label: 'Flow State' }
    };

    const session = presets[preset];
    setCurrentSession(session);
    setTimerMinutes(session.duration);
    setTimerSeconds(0);
    setTimerPreset(preset);
    setIsTimerActive(true);
  };

  const toggleTimer = () => {
    setIsTimerActive(!isTimerActive);
  };

  const resetTimer = () => {
    setIsTimerActive(false);
    setTimerMinutes(currentSession.duration);
    setTimerSeconds(0);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-secondary)] p-8 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Welcome back, <span className="text-yellow-300">{userName}</span>! 👋
              </h1>
              <p className="text-lg opacity-90 mb-4">
                Your ultimate workspace • where all your creative tools come together
              </p>
              <div className="flex items-center space-x-6">
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  {userPlan === "free" ? "Free Plan" : "Pro Account"}
                </Badge>
                <span className="text-sm opacity-75">
                  {projectStats.activeProjects} active projects
                </span>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Home className="w-16 h-16" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Projects"
          value={projectStats.totalProjects.toString()}
          change="+12"
          changeType="positive"
          icon={<Rocket />}
          description="all time"
        />
        <StatCard
          title="Total Views"
          value={`${Math.floor(projectStats.totalViews / 1000)}K`}
          change={`+${projectStats.growth}%`}
          changeType="positive"
          icon={<Eye />}
          description="this month"
        />
        <StatCard
          title="Engagement Rate"
          value={`${projectStats.engagement}%`}
          change="+0.8%"
          changeType="positive"
          icon={<Heart />}
          description="avg across platforms"
        />
        <StatCard
          title="Completed Today"
          value={projectStats.completedToday.toString()}
          change="🔥"
          changeType="positive"
          icon={<Award />}
          description="keep it up!"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="heading-3">
              <GradientText>Quick Launch</GradientText>
            </h2>
            <p className="body-base">Jump into your most-used tools</p>
          </div>
          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4" />
            Customize
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action) => (
            <QuickActionCard
              key={action.id}
              title={action.title}
              description={action.description}
              icon={action.icon}
              color={action.color}
              onClick={action.action}
              badge={action.badge}
            />
          ))}
        </div>
      </div>

      {/* Focus Timer & Quick Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        {/* Focus Timer */}
        <Card>
          <div className="text-center space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="heading-5">Focus Timer</h3>
              <div className="flex space-x-1">
                {(['pomodoro', 'deep', 'quick', 'flow'] as const).map((preset) => (
                  <Button
                    key={preset}
                    variant={timerPreset === preset ? "primary" : "ghost"}
                    size="xs"
                    onClick={() => startTimer(preset)}
                  >
                    {preset === 'pomodoro' ? '25m' : preset === 'deep' ? '90m' : preset === 'quick' ? '15m' : '45m'}
                  </Button>
                ))}
              </div>
            </div>

            <div className="relative w-24 h-24 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-secondary)] rounded-full flex items-center justify-center text-white">
                <div className="text-center">
                  <div className="text-sm font-bold">
                    {String(timerMinutes).padStart(2, '0')}:{String(timerSeconds).padStart(2, '0')}
                  </div>
                  <div className="text-xs opacity-75">{currentSession.label}</div>
                </div>
              </div>
            </div>

            <div className="flex justify-center space-x-2">
              <Button variant="ghost" size="sm" onClick={toggleTimer}>
                {isTimerActive ? <PauseCircle className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="sm" onClick={resetTimer}>
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Daily Goals */}
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="heading-5">Daily Goals</h3>
              <Badge variant="neutral" className="text-xs">
                {dailyGoals.filter(g => g.current >= g.target).length}/{dailyGoals.length}
              </Badge>
            </div>

            <div className="space-y-3">
              {dailyGoals.slice(0, 3).map((goal) => (
                <div key={goal.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div style={{ color: goal.color }}>{goal.icon}</div>
                      <span className="text-sm font-medium">{goal.title}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => updateGoalProgress(goal.id, -1)}
                        disabled={goal.current <= 0}
                      >
                        -
                      </Button>
                      <span className="text-xs px-2">{goal.current}/{goal.target}</span>
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => updateGoalProgress(goal.id, 1)}
                        disabled={goal.current >= goal.target}
                      >
                        +
                      </Button>
                    </div>
                  </div>
                  <ProgressBar
                    value={(goal.current / goal.target) * 100}
                    color={goal.color}
                    size="sm"
                  />
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Quick Notes */}
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="heading-5">Quick Notes</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowNotesPanel(!showNotesPanel)}>
                <StickyNote className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Add a quick note..."
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addQuickNote()}
                  className="flex-1 px-3 py-2 text-sm bg-[var(--surface-tertiary)] border border-[var(--border-primary)] rounded-lg focus:ring-2 focus:ring-[var(--brand-primary)] focus:border-transparent outline-none"
                />
                <Button size="sm" onClick={addQuickNote}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-2 max-h-32 overflow-y-auto">
                {quickNotes.slice(0, 3).map((note) => (
                  <div key={note.id} className="flex items-start justify-between p-2 bg-[var(--surface-tertiary)] rounded-lg">
                    <p className="text-sm text-[var(--text-primary)] flex-1">{note.text}</p>
                    <Button variant="ghost" size="xs" onClick={() => deleteNote(note.id)}>
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Notifications */}
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="heading-5">Notifications</h3>
              <div className="relative">
                <Button variant="ghost" size="sm" onClick={() => setShowNotifications(!showNotifications)}>
                  <Bell className="w-4 h-4" />
                  {unreadNotificationsCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadNotificationsCount}
                    </span>
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-2 max-h-32 overflow-y-auto">
              {notifications.slice(0, 3).map((notification) => (
                <motion.div
                  key={notification.id}
                  className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                    notification.read ? 'bg-[var(--surface-tertiary)]' : 'bg-[var(--brand-primary)]10 border border-[var(--brand-primary)]30'
                  }`}
                  onClick={() => markNotificationRead(notification.id)}
                >
                  <div className="flex items-start space-x-2">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      notification.type === 'success' ? 'bg-green-500' :
                      notification.type === 'warning' ? 'bg-yellow-500' :
                      notification.type === 'trend' ? 'bg-blue-500' :
                      'bg-gray-500'
                    }`} />
                    <div className="flex-1">
                      <p className="text-xs font-medium text-[var(--text-primary)]">{notification.title}</p>
                      <p className="text-xs text-[var(--text-secondary)]">{notification.message}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="heading-4">Recent Activity</h3>
                <p className="body-base">Your latest projects and achievements</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => onNavigateToTab?.("history")}>
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center space-x-4 p-4 rounded-xl bg-[var(--surface-tertiary)] hover:bg-[var(--surface-quaternary)] transition-all duration-200 cursor-pointer"
                >
                  <div 
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: `${getStatusColor(activity.status)}20`, color: getStatusColor(activity.status) }}
                  >
                    {getTypeIcon(activity.type)}
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-semibold text-[var(--text-primary)] mb-1">
                      {activity.title}
                    </h4>
                    <div className="flex items-center space-x-3 text-sm">
                      <span className="text-[var(--text-secondary)]">
                        {activity.platform}
                      </span>
                      <span className="text-[var(--text-tertiary)]">
                        {formatTimeAgo(activity.timestamp)}
                      </span>
                      {activity.performance && (
                        <span className="text-[var(--color-success)]">
                          {activity.performance}% performance
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <Badge
                      variant={
                        activity.status === "completed" ? "success" :
                        activity.status === "in_progress" ? "warning" : "neutral"
                      }
                    >
                      {activity.status.replace("_", " ")}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>

        {/* Insights Panel */}
        <div>
          <Card>
            <div className="space-y-6">
              <div>
                <h3 className="heading-4 mb-4">Performance Insights</h3>
                
                {/* Growth Chart Mockup */}
                <div className="h-32 bg-gradient-to-r from-[var(--brand-primary)]10 to-[var(--brand-secondary)]10 rounded-xl flex items-center justify-center mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--brand-primary)] mb-1">
                      +{projectStats.growth}%
                    </div>
                    <div className="text-sm text-[var(--text-secondary)]">
                      Growth this month
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-[var(--text-secondary)]">Content Quality</span>
                      <span className="text-sm font-medium">92%</span>
                    </div>
                    <ProgressBar value={92} color="var(--color-success)" size="sm" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-[var(--text-secondary)]">Engagement</span>
                      <span className="text-sm font-medium">78%</span>
                    </div>
                    <ProgressBar value={78} color="var(--brand-primary)" size="sm" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-[var(--text-secondary)]">Consistency</span>
                      <span className="text-sm font-medium">85%</span>
                    </div>
                    <ProgressBar value={85} color="var(--color-warning)" size="sm" />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-primary)]">
                <h4 className="font-semibold text-[var(--text-primary)] mb-3">Achievements</h4>
                <div className="space-y-3">
                  {achievements.slice(0, 2).map((achievement) => (
                    <div key={achievement.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            achievement.unlocked ? 'bg-[var(--color-success)]20 text-[var(--color-success)]' : 'bg-[var(--text-tertiary)]20 text-[var(--text-tertiary)]'
                          }`}>
                            {achievement.icon}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[var(--text-primary)]">{achievement.title}</p>
                            <p className="text-xs text-[var(--text-secondary)]">{achievement.description}</p>
                          </div>
                        </div>
                      </div>
                      <ProgressBar
                        value={(achievement.progress / achievement.target) * 100}
                        color={achievement.unlocked ? "var(--color-success)" : "var(--text-tertiary)"}
                        size="xs"
                      />
                      <div className="flex justify-between text-xs text-[var(--text-secondary)]">
                        <span>{achievement.progress.toLocaleString()}</span>
                        <span>{achievement.target.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-primary)]">
                <h4 className="font-semibold text-[var(--text-primary)] mb-3">Quick Tips</h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-[var(--color-success)]20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Zap className="w-3 h-3 text-[var(--color-success)]" />
                    </div>
                    <div>
                      <p className="text-sm text-[var(--text-primary)] font-medium">
                        Trending opportunity
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        "AI productivity" is gaining 156% this week
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-[var(--brand-primary)]20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Target className="w-3 h-3 text-[var(--brand-primary)]" />
                    </div>
                    <div>
                      <p className="text-sm text-[var(--text-primary)] font-medium">
                        Optimize posting time
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Your audience is most active at 2-4 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom CTA */}
      <Card variant="glow" className="text-center">
        <div className="space-y-4">
          <div className="w-16 h-16 bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-secondary)] rounded-2xl flex items-center justify-center text-white mx-auto">
            <Star className="w-8 h-8" />
          </div>
          <div>
            <h3 className="heading-4 mb-2">
              <GradientText>Ready to Create Something Amazing?</GradientText>
            </h3>
            <p className="body-base max-w-md mx-auto">
              Use AI-powered tools to generate content that engages your audience and grows your brand.
            </p>
          </div>
          <div className="flex justify-center space-x-3">
            <Button variant="primary" onClick={() => onNavigateToTab?.("generator")}>
              <Plus className="w-4 h-4" />
              Start Creating
            </Button>
            <Button variant="secondary" onClick={() => onNavigateToTab?.("trends")}>
              <Search className="w-4 h-4" />
              Explore Trends
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default StudioHubWorldClass;
