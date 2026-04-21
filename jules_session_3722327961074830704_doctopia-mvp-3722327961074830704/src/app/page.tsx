import { TopNav } from "@/components/layout/TopNav";
import { LeftSidebar } from "@/components/layout/LeftSidebar";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { Button } from "@/components/ui/button";
import { BrainCircuit, CheckCircle, Minus, Plus, SidebarClose, Send } from "lucide-react";
import prisma from "@/lib/db/prisma";

export default async function LibraryPage() {
  // Fetch the active topic (mocked to Heart Anatomy for now)
  const topic = await prisma.topic.findFirst({
    where: { name: 'Heart Anatomy' },
    include: {
      system: {
        include: { subject: true }
      }
    }
  });

  return (
    <div className="flex flex-col h-screen bg-[#f8f9fc] overflow-hidden">
      <TopNav />
      
      <div className="flex flex-1 overflow-hidden">
        <LeftSidebar />
        
        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0 bg-white relative shadow-[-10px_0_20px_-10px_rgba(0,0,0,0.02)] z-10">
          {/* Breadcrumb & Toolbar */}
          <div className="h-16 border-b border-gray-100 flex items-center justify-between px-8 shrink-0 bg-white sticky top-0 z-20">
            <div className="flex items-center text-sm font-medium text-gray-500">
              <span>{topic?.system?.subject?.name || 'General Medicine'}</span>
              <span className="mx-2">/</span>
              <span className="text-gray-900 font-bold">{topic?.system?.name || 'Cardiovascular System'}</span>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" className="text-gray-600 border-gray-200 font-semibold gap-2 shadow-sm rounded-lg h-9">
                <CheckCircle className="w-4 h-4 text-gray-400" />
                Mark as Reviewed
              </Button>
              <Button variant="outline" className="text-primary border-primary/30 font-bold gap-2 shadow-sm rounded-lg h-9 hover:bg-primary/5">
                <BrainCircuit className="w-4 h-4" />
                Ask AI
              </Button>
              
              <div className="flex items-center border border-gray-200 rounded-lg h-9 bg-gray-50 p-1 mx-2">
                <button className="w-7 h-7 flex items-center justify-center hover:bg-white rounded shadow-sm text-gray-500 transition-colors"><Minus className="w-3.5 h-3.5" /></button>
                <span className="text-xs font-bold w-12 text-center text-gray-700">100%</span>
                <button className="w-7 h-7 flex items-center justify-center hover:bg-white rounded shadow-sm text-gray-500 transition-colors"><Plus className="w-3.5 h-3.5" /></button>
              </div>
              
              <button className="text-gray-400 hover:text-gray-700 transition-colors border border-gray-200 p-2 rounded-lg hover:bg-gray-50">
                <SidebarClose className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Note Content Scrollable Area */}
          <div className="flex-1 overflow-y-auto px-16 py-12 scroll-smooth">
            <div className="max-w-3xl mx-auto">
              <h1 className="font-serif text-[42px] font-bold text-[#111827] mb-10 tracking-tight leading-tight">
                {topic?.system?.name || 'Cardiovascular System'}
              </h1>

              {/* Injected HTML content from DB */}
              <div 
                className="prose prose-lg prose-headings:font-serif prose-headings:text-[#111827] prose-p:text-[#374151] prose-p:leading-relaxed prose-strong:text-[#111827] prose-strong:font-semibold max-w-none"
                dangerouslySetInnerHTML={{ __html: topic?.noteContent || '' }}
              />
            </div>
          </div>

          {/* Fixed AI Input at Bottom */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6 pointer-events-none">
            <div className="bg-white rounded-full border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex items-center p-1.5 pointer-events-auto">
              <input 
                type="text" 
                placeholder="Ask AI about this topic..." 
                className="flex-1 bg-transparent border-none focus:ring-0 px-4 py-2 text-sm text-gray-700 outline-none"
              />
              <button className="w-10 h-10 rounded-full bg-[#b4adff] flex items-center justify-center text-white shadow-sm hover:bg-primary transition-colors shrink-0">
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </div>
          </div>
        </main>

        <RightSidebar />
      </div>
    </div>
  );
}
