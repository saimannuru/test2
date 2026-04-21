import { LayoutDashboard, Users, BookOpen, Settings, Bell, Shield, Database, Activity, LogOut } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen bg-[#f3f4f6]">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800 shrink-0">
          <Link href="/admin/dashboard" className="flex items-center gap-2 text-white">
            <Shield className="w-6 h-6 text-indigo-400" />
            <span className="font-serif font-bold text-xl tracking-tight">Admin Center</span>
          </Link>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">Doctopia.in</p>
        </div>

        <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-1 px-3">
          <AdminNavLink href="/admin/dashboard" icon={<LayoutDashboard className="w-4 h-4" />} label="Command Center" />
          
          <div className="mt-4 mb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">Platform</div>
          <AdminNavLink href="/admin/users" icon={<Users className="w-4 h-4" />} label="Users & Cohorts" />
          <AdminNavLink href="/admin/content/topics" icon={<BookOpen className="w-4 h-4" />} label="Content CMS" />
          <AdminNavLink href="/admin/media" icon={<Database className="w-4 h-4" />} label="Media Assets" />
          
          <div className="mt-4 mb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">Intelligence</div>
          <AdminNavLink href="/admin/analytics" icon={<Activity className="w-4 h-4" />} label="Learning Analytics" />
          <AdminNavLink href="/admin/ai" icon={<Settings className="w-4 h-4" />} label="AI Control Panel" />
        </div>

        <div className="p-4 border-t border-slate-800 shrink-0">
          <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-lg">
            <div className="w-8 h-8 bg-indigo-500 rounded flex items-center justify-center text-white font-bold text-sm">
              SA
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">System Admin</p>
              <p className="text-xs text-slate-400 truncate">Super Admin</p>
            </div>
            <button className="text-slate-400 hover:text-white"><LogOut className="w-4 h-4" /></button>
          </div>
        </div>
      </aside>

      {/* Main Admin Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Admin Top Nav */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex items-center gap-2">
            <Badge className="bg-indigo-100 text-indigo-700 border-indigo-200 hover:bg-indigo-200">Production</Badge>
          </div>
          <div className="flex items-center gap-4 text-gray-500">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              System Healthy
            </div>
            <div className="h-4 w-px bg-gray-300"></div>
            <button className="hover:text-gray-900 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

function AdminNavLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  // Mock active state for MVP
  const isActive = href === "/admin/content/topics" || href === "/admin/dashboard"; 
  
  return (
    <Link 
      href={href} 
      className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive 
          ? "bg-indigo-500/10 text-indigo-400" 
          : "hover:bg-slate-800/50 hover:text-white text-slate-300"
      }`}
    >
      {icon}
      {label}
    </Link>
  );
}
