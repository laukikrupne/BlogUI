export interface CreatePostRequest {
  title: string;
  excerpt?: string;
  context?: string;
  publishedAt?: string | null;
  publishStatus?: boolean;
  tags?: string[];
}