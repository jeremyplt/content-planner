import { VideoIdea } from "./types";

const KEY = "content_planner_videos";

export function getVideos(): VideoIdea[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveVideos(videos: VideoIdea[]) {
  localStorage.setItem(KEY, JSON.stringify(videos));
}

export function addVideo(video: Omit<VideoIdea, "id" | "createdAt" | "updatedAt">): VideoIdea {
  const videos = getVideos();
  const now = new Date().toISOString();
  const newVideo: VideoIdea = {
    ...video,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  videos.push(newVideo);
  saveVideos(videos);
  return newVideo;
}

export function updateVideo(id: string, updates: Partial<VideoIdea>) {
  const videos = getVideos();
  const idx = videos.findIndex((v) => v.id === id);
  if (idx === -1) return;
  videos[idx] = { ...videos[idx], ...updates, updatedAt: new Date().toISOString() };
  saveVideos(videos);
}

export function deleteVideo(id: string) {
  saveVideos(getVideos().filter((v) => v.id !== id));
}
