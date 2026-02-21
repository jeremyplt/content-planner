"use client";

import { useState, useEffect, useCallback } from "react";
import { VideoIdea } from "@/lib/types";
import { getVideos, addVideo, updateVideo } from "@/lib/storage";
import { KanbanBoard } from "@/components/KanbanBoard";
import { AddVideoModal } from "@/components/AddVideoModal";

export default function Home() {
  const [videos, setVideos] = useState<VideoIdea[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingVideo, setEditingVideo] = useState<VideoIdea | null>(null);

  const refresh = useCallback(() => setVideos(getVideos()), []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleSave = (data: Omit<VideoIdea, "id" | "createdAt" | "updatedAt">) => {
    if (editingVideo) {
      updateVideo(editingVideo.id, data);
    } else {
      addVideo(data);
    }
    refresh();
    setShowModal(false);
    setEditingVideo(null);
  };

  const handleEdit = (video: VideoIdea) => {
    setEditingVideo(video);
    setShowModal(true);
  };

  const stats = {
    total: videos.length,
    inProgress: videos.filter((v) => !["idea", "published"].includes(v.status)).length,
    published: videos.filter((v) => v.status === "published").length,
    thisMonth: videos.filter(
      (v) => v.publishedDate?.startsWith(new Date().toISOString().slice(0, 7))
    ).length,
  };

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-full mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Content Planner</h1>
            <p className="text-gray-500">YouTube video pipeline manager</p>
          </div>
          <button
            onClick={() => { setEditingVideo(null); setShowModal(true); }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            + New Video
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Total Ideas", value: stats.total, color: "text-blue-600" },
            { label: "In Progress", value: stats.inProgress, color: "text-orange-600" },
            { label: "Published", value: stats.published, color: "text-green-600" },
            { label: "This Month", value: stats.thisMonth, color: "text-purple-600" },
          ].map((s) => (
            <div key={s.label} className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <KanbanBoard videos={videos} onRefresh={refresh} onEdit={handleEdit} />

        {showModal && (
          <AddVideoModal
            video={editingVideo}
            onSave={handleSave}
            onClose={() => { setShowModal(false); setEditingVideo(null); }}
          />
        )}
      </div>
    </main>
  );
}
