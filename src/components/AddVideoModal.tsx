"use client";

import { useState } from "react";
import { VideoIdea, VideoStatus } from "@/lib/types";

interface Props {
  video?: VideoIdea | null;
  onSave: (data: Omit<VideoIdea, "id" | "createdAt" | "updatedAt">) => void;
  onClose: () => void;
}

export function AddVideoModal({ video, onSave, onClose }: Props) {
  const [title, setTitle] = useState(video?.title || "");
  const [description, setDescription] = useState(video?.description || "");
  const [status, setStatus] = useState<VideoStatus>(video?.status || "idea");
  const [platform, setPlatform] = useState(video?.platform || "youtube");
  const [priority, setPriority] = useState(video?.priority || "medium");
  const [tags, setTags] = useState(video?.tags.join(", ") || "");
  const [targetDate, setTargetDate] = useState(video?.targetDate || "");
  const [scriptNotes, setScriptNotes] = useState(video?.scriptNotes || "");
  const [thumbnailNotes, setThumbnailNotes] = useState(video?.thumbnailNotes || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      title: title.trim(),
      description: description.trim(),
      status,
      platform: platform as "youtube" | "shorts" | "both",
      priority: priority as "low" | "medium" | "high",
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      targetDate: targetDate || undefined,
      scriptNotes: scriptNotes || undefined,
      thumbnailNotes: thumbnailNotes || undefined,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-white dark:bg-gray-900 rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-bold">{video ? "Edit Video" : "New Video Idea"}</h2>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-800"
              placeholder="How I Built a 250K Download App..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-800"
              placeholder="Key points, angle, hook..."
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as VideoStatus)}
                className="w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-800">
                <option value="idea">Idea</option>
                <option value="scripting">Scripting</option>
                <option value="filming">Filming</option>
                <option value="editing">Editing</option>
                <option value="thumbnail">Thumbnail</option>
                <option value="scheduled">Scheduled</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Platform</label>
              <select value={platform} onChange={(e) => setPlatform(e.target.value)}
                className="w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-800">
                <option value="youtube">YouTube</option>
                <option value="shorts">Shorts</option>
                <option value="both">Both</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-800">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Tags (comma separated)</label>
              <input type="text" value={tags} onChange={(e) => setTags(e.target.value)}
                className="w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-800"
                placeholder="dev, AI, tutorial" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Target Date</label>
              <input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)}
                className="w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-800" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Script Notes</label>
            <textarea value={scriptNotes} onChange={(e) => setScriptNotes(e.target.value)} rows={2}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-800"
              placeholder="Outline, key points..." />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Thumbnail Notes</label>
            <textarea value={thumbnailNotes} onChange={(e) => setThumbnailNotes(e.target.value)} rows={2}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-800"
              placeholder="Style, text overlay ideas..." />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              Cancel
            </button>
            <button type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              {video ? "Save" : "Add Video"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
