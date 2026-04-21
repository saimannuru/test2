import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Activity, BookOpen, BrainCircuit, ArrowUpRight, AlertCircle } from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-serif">Command Center</h1>
          <p className="text-gray-500 text-sm mt-1">Platform overview and real-time health</p>
        </div>
        <div className="text-sm text-gray-500 font-medium bg-white px-3 py-1.5 rounded-md border border-gray-200 shadow-sm">
          Last updated: Just now
        </div>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Users" value="12,450" change="+14% this month" icon={<Users className="w-4 h-4 text-blue-500" />} />
        <MetricCard title="Active Learners (DAU)" value="3,210" change="+5% from yesterday" icon={<Activity className="w-4 h-4 text-green-500" />} />
        <MetricCard title="Content Assets" value="8,942" change="+120 this week" icon={<BookOpen className="w-4 h-4 text-purple-500" />} />
        <MetricCard title="AI Queries Today" value="14,205" change="-1% hallucination rate" icon={<BrainCircuit className="w-4 h-4 text-orange-500" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Charts/Main Data */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Platform Engagement</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center text-gray-400 text-sm font-medium">
                [ Engagement Trend Chart Placeholder ]
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Content Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { title: "Heart Anatomy", type: "Note Edit", time: "10 mins ago", author: "Dr. Admin" },
                  { title: "Pharmacokinetics", type: "New MCQ", time: "1 hr ago", author: "System" },
                  { title: "ECG Basics", type: "Image Added", time: "2 hrs ago", author: "Dr. Admin" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="font-medium text-sm text-gray-900">{item.title}</p>
                      <p className="text-xs text-gray-500">{item.type} • by {item.author}</p>
                    </div>
                    <span className="text-xs text-gray-400">{item.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Alerts & Actions */}
        <div className="space-y-6">
          <Card className="border-orange-200">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2 text-orange-600">
                <AlertCircle className="w-5 h-5" />
                <CardTitle className="text-base text-orange-800">System Alerts</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="bg-orange-50 p-3 rounded text-sm text-orange-900 border border-orange-100">
                  <span className="font-bold">AI Flag:</span> High fallback rate on "Biochemistry" module in the last hour.
                </li>
                <li className="bg-yellow-50 p-3 rounded text-sm text-yellow-900 border border-yellow-100">
                  <span className="font-bold">Content:</span> 12 reported broken image links need review.
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
              <button className="flex items-center justify-between p-3 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-700 text-gray-700 rounded border border-gray-100 transition-colors text-sm font-medium">
                Add New Topic <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </button>
              <button className="flex items-center justify-between p-3 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-700 text-gray-700 rounded border border-gray-100 transition-colors text-sm font-medium">
                Review AI Flags (5) <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </button>
              <button className="flex items-center justify-between p-3 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-700 text-gray-700 rounded border border-gray-100 transition-colors text-sm font-medium">
                Manage Subscriptions <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, change, icon }: { title: string, value: string, change: string, icon: React.ReactNode }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
          </div>
          <div className="p-2 bg-gray-50 rounded-md">
            {icon}
          </div>
        </div>
        <div className="mt-4 flex items-center text-xs">
          <span className="text-green-600 font-medium bg-green-50 px-1.5 py-0.5 rounded mr-2">{change.split(' ')[0]}</span>
          <span className="text-gray-500">{change.split(' ').slice(1).join(' ')}</span>
        </div>
      </CardContent>
    </Card>
  );
}
