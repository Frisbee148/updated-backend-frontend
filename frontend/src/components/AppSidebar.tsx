import { 
  LayoutDashboard, 
  UserPlus, 
  User, 
  Users, 
  Wallet, 
  TrendingUp, 
  PiggyBank, 
  CheckSquare, 
  LogOut,
  Menu,
  X,
  ChevronDown,
  ArrowUpCircle,
  History,
  Plus,
  FileText,
  DollarSign,
  UserCheck,
  Gift,
  TrendingDown,
  Download
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { 
    title: "Activation", 
    url: "/activation", 
    icon: UserPlus,
    subItems: [
      { title: "Package Upgrade", url: "/activation/package-upgrade", icon: ArrowUpCircle },
      { title: "Activation History", url: "/activation/history", icon: History },
    ]
  },
  { title: "Profile", url: "/profile", icon: User },
  { title: "Genealogy", url: "/genealogy", icon: Users },
  { 
    title: "Fund Management", 
    url: "/fund-management", 
    icon: PiggyBank,
    subItems: [
      { title: "Add Fund", url: "/fund-management/add-fund", icon: Plus },
      { title: "Fund Report", url: "/fund-management/report", icon: FileText },
    ]
  },
  { 
    title: "Earning Report", 
    url: "/earning-report", 
    icon: TrendingUp,
    subItems: [
      { title: "Level Income", url: "/earning-report/level-income", icon: TrendingUp },
      { title: "Referral Income", url: "/earning-report/referral-income", icon: UserCheck },
      { title: "Reward Income", url: "/earning-report/reward-income", icon: Gift },
      { title: "ROI Income", url: "/earning-report/roi-income", icon: DollarSign },
    ]
  },
  { 
    title: "Wallet", 
    url: "/wallet", 
    icon: Wallet,
    subItems: [
      { title: "Withdrawal", url: "/wallet/withdrawal", icon: TrendingDown },
      { title: "Withdrawal Report", url: "/wallet/withdrawal-report", icon: Download },
    ]
  },
  { title: "Task", url: "/task", icon: CheckSquare },
  { title: "Logout", url: "/logout", icon: LogOut },
];

// Sidebar content component that can be reused
const SidebarContentComponent = ({ onItemClick = () => {}, isMobile = false }) => {
  const [openItems, setOpenItems] = useState<string[]>([]);
  const { state } = useSidebar();
  const collapsed = !isMobile && state === "collapsed";

  const toggleItem = (title: string) => {
    setOpenItems(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const handleNavClick = () => {
    if (isMobile) {
      onItemClick();
    }
  };

  const navigate = useNavigate();

  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  // Add logout handler
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
    if (isMobile) onItemClick();
  };

  return (
    <div className="h-full bg-gradient-card">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="text-center">
          {!collapsed ? (
            <>
              <h1 className="text-2xl font-bold text-neon">7X Upstox</h1>
              <p className="text-sm text-muted-foreground">Trading Platform</p>
            </>
          ) : (
            <span className="text-lg font-bold text-neon">7X</span>
          )}
        </div>
      </div>
      {/* User Profile */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center glow-neon">
              <span className="text-lg font-bold text-primary-foreground">{user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'}</span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-sidebar-background"></div>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{user?.name || 'User'}</p>
              <p className="text-xs text-muted-foreground">ID: {user?.storeid || '-'}</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto">
        <nav className="p-2">
          {navItems.map((item) => (
            <div key={item.title} className="mb-1">
              {item.title === "Logout" ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-3 px-3 py-2 rounded-lg transition-smooth text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground w-full"
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {!collapsed && <span className="truncate">{item.title}</span>}
                </button>
              ) : item.subItems ? (
                <Collapsible
                  open={openItems.includes(item.title)}
                  onOpenChange={() => toggleItem(item.title)}
                >
                  <CollapsibleTrigger asChild>
                    <button className="flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-smooth text-sidebar-foreground">
                      <div className="flex items-center space-x-3">
                        <item.icon className="h-5 w-5 flex-shrink-0" />
                        {!collapsed && <span className="truncate">{item.title}</span>}
                      </div>
                      {!collapsed && (
                        <ChevronDown className={`h-4 w-4 transition-transform ${
                          openItems.includes(item.title) ? "rotate-180" : ""
                        }`} />
                      )}
                    </button>
                  </CollapsibleTrigger>
                  {!collapsed && (
                    <CollapsibleContent>
                      <div className="ml-6 mt-1">
                        {item.subItems.map((subItem) => (
                          <NavLink
                            key={subItem.title}
                            to={subItem.url}
                            onClick={handleNavClick}
                            className={({ isActive }) =>
                              `flex items-center space-x-3 px-3 py-2 rounded-lg transition-smooth mb-1 ${
                                isActive
                                  ? "bg-gradient-primary text-primary-foreground glow-neon"
                                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                              }`
                            }
                          >
                            <subItem.icon className="h-4 w-4 flex-shrink-0" />
                            <span className="truncate text-sm">{subItem.title}</span>
                          </NavLink>
                        ))}
                      </div>
                    </CollapsibleContent>
                  )}
                </Collapsible>
              ) : (
                <NavLink
                  to={item.url}
                  end
                  onClick={handleNavClick}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2 rounded-lg transition-smooth ${
                      isActive
                        ? "bg-gradient-primary text-primary-foreground glow-neon"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    }`
                  }
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {!collapsed && <span className="truncate">{item.title}</span>}
                </NavLink>
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
};

export function AppSidebar() {
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Mobile Sidebar (Sheet/Drawer)
  if (isMobile) {
    return (
      <>
        {/* Mobile Menu Button - Fixed position */}
        <Button
          variant="ghost"
          size="icon"
          className="fixed top-3 -left-1 z-50 md:hidden"
          onClick={() => setIsOpen(true)}
        >
          <Menu className="h-6 w-6" />
        </Button>

        {/* Mobile Sheet/Drawer */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetContent side="left" className="p-0 w-[280px] sm:w-[320px]">
            
            <div className="h-[calc(100vh-73px)] overflow-y-auto">
              <SidebarContentComponent 
                onItemClick={() => setIsOpen(false)} 
                isMobile={true}
              />
            </div>
          </SheetContent>
        </Sheet>
      </>
    );
  }

  // Desktop Sidebar
  return (
    <Sidebar
      className="hidden md:flex transition-all duration-300 border-r border-sidebar-border"
      side="left"
      variant="sidebar"
    >
      <SidebarContent className="h-full">
        <SidebarContentComponent isMobile={false} />
      </SidebarContent>
    </Sidebar>
  );
}