import { Search, ChevronDown, ChevronRight, CheckCircle2, Circle } from "lucide-react";
import prisma from "@/lib/db/prisma";

export async function LeftSidebar() {
  // Fetch curriculum structure from the database
  const subjects = await prisma.subject.findMany({
    orderBy: { order: 'asc' },
    include: {
      systems: {
        orderBy: { order: 'asc' },
        include: {
          topics: {
            orderBy: { order: 'asc' },
            include: {
              progress: true // In a real app, filter by userId
            }
          }
        }
      }
    }
  });

  return (
    <aside className="w-72 bg-white border-r border-border h-full flex flex-col shrink-0 overflow-hidden">
      {/* Index Header */}
      <div className="p-5 border-b border-gray-100 shrink-0">
        <h2 className="font-serif font-bold text-xl text-gray-900">Index</h2>
        <p className="text-xs text-gray-500 font-medium tracking-wide uppercase mt-1">Curriculum</p>
      </div>

      {/* Search */}
      <div className="p-4 shrink-0">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search curriculum..." 
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      {/* Navigation Tree */}
      <div className="flex-1 overflow-y-auto px-3 pb-6">
        <div className="space-y-1">
          {subjects.map((subject, sIdx) => {
            const isGenMed = subject.name === "General Medicine";
            
            return (
              <div key={subject.id} className="mb-2">
                {/* Subject Header */}
                <div className="flex items-center justify-between px-2 py-2 group cursor-pointer hover:bg-gray-50 rounded-md">
                  <div className="flex items-center gap-2">
                    {isGenMed ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-800">{subject.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Mock Progress Bar */}
                    <div className="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden flex">
                      <div className="bg-green-500 h-full" style={{ width: sIdx === 0 ? '40%' : sIdx === 1 ? '50%' : sIdx === 2 ? '100%' : '10%' }}></div>
                      {sIdx === 0 && <div className="bg-yellow-400 h-full w-[20%]"></div>}
                      {sIdx === 0 && <div className="bg-primary/30 h-full w-[30%]"></div>}
                    </div>
                    <span className="text-[10px] font-bold text-gray-500">{sIdx === 0 ? '58%' : sIdx === 1 ? '50%' : sIdx === 2 ? '100%' : '10%'}</span>
                  </div>
                </div>

                {/* Systems (if expanded) */}
                {isGenMed && subject.systems.map((system) => {
                  const isCardio = system.name === "Cardiovascular System";
                  
                  return (
                    <div key={system.id} className="ml-2 mt-1 space-y-1 border-l border-gray-100 pl-2">
                      <div className={`flex items-center justify-between px-2 py-2 cursor-pointer rounded-md ${isCardio ? 'bg-primary/5 text-primary' : 'hover:bg-gray-50 text-gray-700'}`}>
                        <div className="flex items-center gap-2">
                          {isCardio ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                          <span className={`text-sm ${isCardio ? 'font-semibold' : 'font-medium'}`}>{system.name}</span>
                        </div>
                        {isCardio && (
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-1.5 bg-gray-200 rounded-full overflow-hidden flex">
                              <div className="bg-green-500 h-full w-[40%]"></div>
                              <div className="bg-primary h-full w-[30%]"></div>
                            </div>
                            <span className="text-[10px] font-bold text-primary">33%</span>
                          </div>
                        )}
                      </div>

                      {/* Topics (if expanded) */}
                      {isCardio && system.topics.map((topic, tIdx) => {
                        const isAnatomy = topic.name === "Heart Anatomy";
                        const isCycle = topic.name === "Cardiac Cycle";
                        
                        return (
                          <div key={topic.id} className="ml-4 mt-1 space-y-1">
                            <div className="flex items-center justify-between px-2 py-1.5 hover:bg-gray-50 rounded-md cursor-pointer group">
                              <div className="flex items-center gap-2">
                                <ChevronDown className={`w-3.5 h-3.5 ${isAnatomy ? 'text-gray-400' : 'text-transparent'}`} />
                                <span className={`text-[13px] ${isAnatomy ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>{topic.name}</span>
                              </div>
                              {isAnatomy && (
                                <div className="w-8 h-1.5 bg-gray-100 rounded-full overflow-hidden flex">
                                  <div className="bg-green-500 h-full w-[60%]"></div>
                                  <div className="bg-yellow-400 h-full w-[20%]"></div>
                                </div>
                              )}
                            </div>
                            
                            {/* Subtopics (Mocked for Anatomy) */}
                            {isAnatomy && (
                              <div className="ml-6 space-y-1 mt-1">
                                <div className="flex items-center gap-2 px-2 py-1 text-[13px] text-green-600 font-medium">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Heart Anatomy
                                </div>
                                <div className="flex items-center gap-2 px-2 py-1 text-[13px] text-yellow-600 font-medium">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Cardiac Cycle
                                </div>
                                <div className="flex items-center gap-2 px-2 py-1 text-[13px] text-gray-500">
                                  <Circle className="w-3.5 h-3.5 text-gray-300" />
                                  ECG Basics
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                      
                      {/* Pathology Mock Topic */}
                      {isCardio && (
                        <div className="ml-4 mt-1">
                           <div className="flex items-center justify-between px-2 py-1.5 hover:bg-gray-50 rounded-md cursor-pointer text-gray-500 text-[13px]">
                              <div className="flex items-center gap-2">
                                <ChevronRight className="w-3.5 h-3.5" />
                                <span>Pathology</span>
                              </div>
                              <span className="text-[10px] font-medium">0%</span>
                           </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Overall Progress Bottom Widget */}
      <div className="p-4 border-t border-gray-100 shrink-0 bg-gray-50/50">
        <div className="flex items-center gap-4 bg-white p-3 rounded-xl border border-gray-200 shadow-sm">
          <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-gray-100"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-green-500"
                strokeWidth="3"
                strokeDasharray="55, 100"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-[10px] font-bold text-gray-800">55%</span>
          </div>
          <div>
            <h4 className="text-xs font-bold text-gray-900">Overall Progress</h4>
            <p className="text-[10px] text-gray-500 font-medium">17 of 31 topics</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
