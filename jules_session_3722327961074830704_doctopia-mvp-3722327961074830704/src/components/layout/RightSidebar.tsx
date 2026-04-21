import { BookOpen, Layers, FileText, Map, Sparkles, MessageSquare, Headphones, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";

export function RightSidebar() {
  return (
    <aside className="w-80 bg-[#fbfbfe] border-l border-border h-full flex flex-col shrink-0 overflow-y-auto">
      <div className="p-5 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-[#fbfbfe] z-10">
        <div>
          <h2 className="font-serif font-bold text-xl text-gray-900">Studio</h2>
          <p className="text-xs text-gray-500 font-medium italic mt-1">Tools for: Cardiovascular System</p>
        </div>
        <button className="text-gray-400 hover:text-gray-600 transition-colors">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="p-5 grid grid-cols-2 gap-4">
        <ToolCard 
          icon={<BookOpen className="w-5 h-5 text-blue-500" />} 
          title="PYQs" 
          desc="Previous Year Questions" 
          bg="bg-blue-50" 
        />
        <ToolCard 
          icon={<Layers className="w-5 h-5 text-green-500" />} 
          title="Flashcards" 
          desc="Active recall for this topic" 
          bg="bg-green-50" 
        />
        <ToolCard 
          icon={<FileText className="w-5 h-5 text-pink-500" />} 
          title="One Page Notes" 
          desc="Concise summary" 
          bg="bg-pink-50" 
        />
        <ToolCard 
          icon={<div className="w-5 h-5 text-purple-500 font-bold flex items-center justify-center text-sm">?</div>} 
          title="MCQs" 
          desc="Practice questions" 
          bg="bg-purple-50" 
        />
        <ToolCard 
          icon={<Map className="w-5 h-5 text-orange-500" />} 
          title="Mind Map" 
          desc="Visual concept map" 
          bg="bg-orange-50" 
        />
        <ToolCard 
          icon={<Headphones className="w-5 h-5 text-indigo-500" />} 
          title="Audio Overview" 
          desc="Listen to AI-narrated summary" 
          bg="bg-indigo-50" 
        />
        <ToolCard 
          icon={<Sparkles className="w-5 h-5 text-teal-500" />} 
          title="Personalized Notes" 
          desc="Your custom notes" 
          bg="bg-teal-50" 
        />
        <ToolCard 
          icon={<MessageSquare className="w-5 h-5 text-amber-500" />} 
          title="AI Answers" 
          desc="Your AI chat history" 
          bg="bg-amber-50" 
        />
      </div>

      <div className="mt-auto p-4 border-t border-gray-100 flex justify-end">
        <button className="text-xs font-bold bg-gray-800 text-white px-3 py-1.5 rounded-md hover:bg-gray-700 transition-colors shadow-sm">
          Toggle Left Panel
        </button>
      </div>
    </aside>
  );
}

function ToolCard({ icon, title, desc, bg }: { icon: React.ReactNode, title: string, desc: string, bg: string }) {
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer border-gray-100 hover:border-gray-200">
      <div className="p-4 flex flex-col h-full">
        <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center mb-3 shrink-0`}>
          {icon}
        </div>
        <h3 className="font-bold text-sm text-gray-900 mb-1 leading-tight">{title}</h3>
        <p className="text-[11px] text-gray-500 leading-snug">{desc}</p>
      </div>
    </Card>
  );
}
