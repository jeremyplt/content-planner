export type VideoStatus = "idea" | "scripting" | "filming" | "editing" | "thumbnail" | "scheduled" | "published";

export interface VideoIdea {
  id: string;
  title: string;
  description: string;
  status: VideoStatus;
  platform: "youtube" | "shorts" | "both";
  tags: string[];
  targetDate?: string; // YYYY-MM-DD
  publishedDate?: string;
  publishedUrl?: string;
  thumbnailNotes?: string;
  scriptNotes?: string;
  priority: "low" | "medium" | "high";
  createdAt: string;
  updatedAt: string;
}

export const STATUS_LABELS: Record<VideoStatus, string> = {
  idea: "💡 Idea",
  scripting: "📝 Scripting",
  filming: "🎥 Filming",
  editing: "✂️ Editing",
  thumbnail: "🖼️ Thumbnail",
  scheduled: "📅 Scheduled",
  published: "✅ Published",
};

export const STATUS_COLORS: Record<VideoStatus, string> = {
  idea: "bg-gray-100 text-gray-700",
  scripting: "bg-blue-100 text-blue-700",
  filming: "bg-yellow-100 text-yellow-700",
  editing: "bg-orange-100 text-orange-700",
  thumbnail: "bg-purple-100 text-purple-700",
  scheduled: "bg-cyan-100 text-cyan-700",
  published: "bg-green-100 text-green-700",
};

export const PRIORITY_COLORS: Record<string, string> = {
  low: "text-gray-400",
  medium: "text-yellow-500",
  high: "text-red-500",
};
