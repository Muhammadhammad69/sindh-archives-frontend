export interface UserStat {
  user: string;
  total: number;
}

export interface AllStatsResponse {
  users: UserStat[];
  total_scanning_images: number;
}

export interface UserStatsResponse {
  user: string;
  total_scanning_images: number;
}

export interface AllStatsFilterResponse {
  range: string;
  users: UserStat[];
  total_scanning_images: number;
}

export interface UserStatsFilterResponse {
  user: string;
  range: string;
  total_scanning_images: number;
}