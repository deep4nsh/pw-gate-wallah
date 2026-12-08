export type GateBranch =
  | 'ALL'
  | 'CE'
  | 'ME'
  | 'CS'
  | 'EC'
  | 'IN'
  | 'DA'
  | 'CH'
  | 'EE'
  | 'AE'
  | 'ES'
  | 'PI'
  | 'RA';

export interface ParsedChapter {
  timeLabel: string;
  seconds: number;
  title: string;
}

export interface ParsedTitleMeta {
  lectureCode?: string;
  subject?: string;
  topic: string;
  series?: string;
}

export interface VideoItem {
  id: string;
  youtubeVideoId: string;
  title: string;
  description: string;
  duration: string;
  instructor: string;
  views: string;
  publishedAt: string;
  /** Optional override; otherwise auto-parsed from description */
  chapters?: ParsedChapter[];
}

export interface Playlist {
  id: string;
  youtubePlaylistId: string;
  branch: Exclude<GateBranch, 'ALL'>;
  subject: string;
  title: string;
  tagline: string;
  channelName: string;
  instructor: string;
  totalHours: string;
  level: 'Foundation' | 'Crash Course' | 'PYQ Series' | 'One Shot';
  videos: VideoItem[];
}

export interface RankerResult {
  id: string;
  name: string;
  air: number;
  branch: Exclude<GateBranch, 'ALL'>;
  year: '2026' | '2025' | '2024';
  score: number;
  marks: string;
  college: string;
  batchOrPlaylist: string;
  quote: string;
}

export interface AppreciationStory {
  id: string;
  studentName: string;
  credential: string;
  branch: Exclude<GateBranch, 'ALL'>;
  playlistUsed: string;
  message: string;
  highlight: string;
}

export interface OfficialResultVideo {
  id: string;
  youtubeVideoId: string;
  title: string;
  branch: GateBranch;
  year: '2026' | '2025' | '2024';
  category: 'Celebration' | 'AIR 1 Interview' | 'Topper Story';
  channelName: string;
  description: string;
}

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  badge: string;
  photoUrl: string;
  credentials: string[];
}
