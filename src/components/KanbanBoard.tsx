"use client";

import { VideoIdea, VideoStatus, STATUS_LABELS, STATUS_COLORS, PRIORITY_COLORS } from "@/lib/types";
import { updateVideo, deleteVideo } from "@/lib/storage";

const COLUMNS: VideoStatus[] = ["idea", "scripting", "filming", "editing", "thumbnail", "scheduled", "published"];

interface Props {
  videos: VideoIdea[];
  onRefresh: () => void;
  onEdit: (video: VideoIdea) => void;
}

export function KanbanBoard({ videos, onRefresh, onEdit }: Props) {
  const moveForward = (video: VideoIdea) => {
    const idx = COLUMNS.indexOf(video.status);
    if (idx < COLUMNS.length - 1) {
      const updates: Partial<VideoIdea> = { status: COLUMNS[idx + 1] };
      if (COLUMNS[idx + 1] === "published") {
        updates.publishedDate = new Date().toISOString().slice(0, 10);
      }
      updateVideo(video.id, updates);
      onRefresh();
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this video idea?")) {
      deleteVideo(id);
      onRefresh();
    }
  };

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {COLUMNS.map((status) => {
        const columnVideos = videos.filter((v) => v.status === status);
        return (
          <div
            key={status}
            className="min-w-[280px] flex-shrink-0 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800"
          >
            <div className="p-3 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
              <span className="font-semibold text-sm">{STATUS_LABELS[status]}</span>
              <span className="text-xs bg-gray-100 dark:bg-gray-800 rounded-full px-2 py-0.5">
                {columnVideos.length}
              </span>
            </div>
            <div className="p-2 space-y-2 min-h-[200px]">
              {columnVideos
                .sort((a, b) => {
                  const p = { high: 0, medium: 1, low: 2 };
                  return p[a.priority] - p[b.priority];
                })
                .map((video) => (
                  <div
                    key={video.id}
                    className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 hover:shadow-sm transition-shadow cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <h3
                        className="font-medium text-sm leading-tight flex-1 cursor-pointer hover:text-blue-600"
                        onClick={() => onEdit(video)}
                      >
                        {video.title}
                      </h3>
                      <span className={`text-xs ${PRIORITY_COLORS[video.priority]}`}>
                        {video.priority === "high" ? "🔴" : video.priority === "medium" ? "🟡" : "⚪"}
                      </span>
                    </div>
                    {video.description && (
                      <p className="text-xs text-gray-500 mb-2 line-clamp-2">{video.description}</p>
                    )}
                    <div className="flex justify-between items-center">
                      <div className="flex gap-1">
                        {video.tags.slice(0, 2).map((t) => (
                          <span key={t} className="text-[10px] bg-blue-50 dark:bg-blue-900/30 text-blue-600 rounded px-1.5 py-0.5">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {status !== "published" && (
                          <button
                            onClick={() => moveForward(video)}
                            className="text-[10px] bg-green-100 dark:bg-green-900/30 text-green-700 rounded px-1.5 py-0.5 hover:bg-green-200"
                          >
                            Next →
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(video.id)}
                          className="text-[10px] bg-red-100 dark:bg-red-900/30 text-red-700 rounded px-1.5 py-0.5 hover:bg-red-200"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                    {video.targetDate && (
                      <p className="text-[10px] text-gray-400 mt-1">Target: {video.targetDate}</p>
                    )}
                  </div>
                ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
