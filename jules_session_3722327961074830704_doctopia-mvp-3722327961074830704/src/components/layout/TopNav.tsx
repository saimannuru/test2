import { 
  Stethoscope, LayoutDashboard, BookOpen, BrainCircuit, GraduationCap, 
  CalendarDays, Settings, Bell, Share, Moon, BarChart2,
  ChevronRight, Sparkles, Sidebar
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function TopNav() {
  return (
    <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-border z-10 shrink-0 shadow-sm relative">
      {/* Left section: Logo */}
      <div className="flex items-center gap-4 w-64">
        <button className="text-gray-400 hover:text-gray-600 transition-colors">
          <Sidebar className="w-5 h-5" />
        </button>
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary text-white p-1.5 rounded-lg">
            <Stethoscope className="w-5 h-5" />
          </div>
          <span className="font-serif font-bold text-xl tracking-tight text-primary">Doctopia.in</span>
        </Link>
      </div>

      {/* Center section: Main Navigation */}
      <nav className="hidden md:flex items-center gap-1 bg-gray-50/80 p-1 rounded-full border border-gray-100">
        <NavLink href="/dashboard" icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" />
        <NavLink href="/" icon={<BookOpen className="w-4 h-4" />} label="Library" active />
        <NavLink href="/qbank" icon={<BrainCircuit className="w-4 h-4" />} label="QBank" />
        <NavLink href="/tests" icon={<GraduationCap className="w-4 h-4" />} label="Tests" />
        <NavLink href="/schedule" icon={<CalendarDays className="w-4 h-4" />} label="Study Schedule" />
      </nav>

      {/* Right section: Utilities */}
      <div className="flex items-center gap-4">
        {/* AI Monitor Toggle */}
        <div className="hidden lg:flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
          <span className="text-sm font-medium text-gray-600">AI Monitor</span>
          <div className="w-8 h-5 bg-green-500 rounded-full flex items-center px-0.5 cursor-pointer shadow-inner">
            <div className="w-4 h-4 bg-white rounded-full shadow-sm ml-auto"></div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-gray-400">
          <button className="hover:text-gray-600 transition-colors"><Moon className="w-5 h-5" /></button>
          <button className="hover:text-gray-600 transition-colors"><BarChart2 className="w-5 h-5" /></button>
          <button className="hover:text-gray-600 transition-colors"><Share className="w-5 h-5" /></button>
          <button className="hover:text-gray-600 transition-colors"><Settings className="w-5 h-5" /></button>
        </div>

        <div className="h-6 w-px bg-gray-200 mx-1"></div>

        <div className="flex items-center gap-3">
          <Badge variant="primary" className="h-6 uppercase font-bold tracking-wider text-[10px]">Pro</Badge>
          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm">
            DR
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({ href, icon, label, active = false }: { href: string; icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <Link 
      href={href} 
      className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
        active 
          ? "bg-white text-primary shadow-sm border border-gray-100/50" 
          : "text-gray-500 hover:text-gray-800 hover:bg-gray-100/50"
      }`}
    >
      {/* {icon} */}
      {label}
    </Link>
  );
}
