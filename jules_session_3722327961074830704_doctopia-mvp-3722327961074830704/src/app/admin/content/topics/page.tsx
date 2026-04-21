import prisma from "@/lib/db/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Eye, Search, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default async function ContentCMSPage() {
  const topics = await prisma.topic.findMany({
    include: {
      system: {
        include: { subject: true }
      }
    },
    orderBy: { updatedAt: 'desc' }
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-serif">Content CMS: Topics</h1>
          <p className="text-gray-500 text-sm mt-1">Manage notes, structures, and linked assets</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Create New Topic
        </Button>
      </div>

      <Card>
        <div className="p-4 border-b border-gray-100 flex gap-4 bg-gray-50/50">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search topics by name or subject..." 
              className="w-full bg-white border border-gray-200 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            />
          </div>
          <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
            <option>All Subjects</option>
            <option>General Medicine</option>
            <option>Surgery</option>
          </select>
        </div>
        <CardContent className="p-0">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 bg-gray-50/50 uppercase border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-medium">Topic Name</th>
                <th className="px-6 py-4 font-medium">Path</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {topics.map((topic) => (
                <tr key={topic.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{topic.name}</td>
                  <td className="px-6 py-4 text-gray-500">
                    {topic.system.subject.name} / {topic.system.name}
                  </td>
                  <td className="px-6 py-4">
                    {topic.noteContent ? (
                      <Badge variant="success">Published</Badge>
                    ) : (
                      <Badge variant="warning">Draft</Badge>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/`} target="_blank">
                        <Button variant="ghost" size="icon" className="text-gray-500 hover:text-indigo-600" title="View in Student App">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Link href={`/admin/content/topics/${topic.id}/edit`}>
                        <Button variant="ghost" size="icon" className="text-gray-500 hover:text-indigo-600">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
