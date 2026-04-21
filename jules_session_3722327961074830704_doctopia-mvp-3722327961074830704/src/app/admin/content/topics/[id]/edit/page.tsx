import prisma from "@/lib/db/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default async function EditTopicPage({ params }: { params: { id: string } }) {
  const topic = await prisma.topic.findUnique({
    where: { id: params.id },
    include: {
      system: {
        include: { subject: true }
      }
    }
  });

  if (!topic) {
    return <div>Topic not found</div>;
  }

  async function updateTopic(formData: FormData) {
    "use server"
    
    const noteContent = formData.get("noteContent") as string;
    
    await prisma.topic.update({
      where: { id: params.id },
      data: { noteContent }
    });

    // Invalidate both the student view and admin view caches
    revalidatePath("/");
    revalidatePath("/admin/content/topics");
    redirect("/admin/content/topics");
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      <div className="flex items-center gap-4">
        <Link href="/admin/content/topics">
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-serif">Edit Topic: {topic.name}</h1>
          <p className="text-gray-500 text-sm mt-1">{topic.system.subject.name} / {topic.system.name}</p>
        </div>
      </div>

      <form action={updateTopic}>
        <Card className="border-indigo-100 shadow-sm">
          <div className="bg-indigo-50/50 p-4 border-b border-indigo-100 flex items-center justify-between rounded-t-xl">
            <h3 className="font-semibold text-indigo-900 text-sm">Note Editor (HTML)</h3>
            <div className="text-xs text-indigo-500 font-medium bg-white px-2 py-1 rounded border border-indigo-100">
              Live Sync Active
            </div>
          </div>
          <CardContent className="p-0">
            <textarea 
              name="noteContent"
              defaultValue={topic.noteContent || ""}
              className="w-full h-[500px] p-6 text-sm font-mono text-gray-800 bg-white focus:outline-none resize-none border-none rounded-b-xl"
              placeholder="Enter HTML content for the note..."
            />
          </CardContent>
        </Card>

        <div className="mt-6 flex justify-end gap-3 sticky bottom-6 p-4 bg-white/80 backdrop-blur-md border border-gray-200 rounded-xl shadow-lg">
          <Link href="/admin/content/topics">
            <Button variant="outline" type="button">Cancel</Button>
          </Link>
          <Button type="submit" className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white">
            <Save className="w-4 h-4" />
            Save & Publish to Student App
          </Button>
        </div>
      </form>
    </div>
  );
}
