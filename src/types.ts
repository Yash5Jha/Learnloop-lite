export interface User {
  id: number;
  username: string;
  email: string;
}

export interface CourseList {
  id: number;
  title: string;
  description: string;
  instructor_name: string;
  image_url?: string;
  price: number; // Price field added
}

export interface Lesson {
  id: number;
  title: string;
  order: number;
  content?: string;
  video_url?: string;
}

export interface Review {
  id: number;
  rating: number;
  comment: string;
  created_at: string;
  user: User;
}

export interface CourseDetail extends CourseList {
  lessons: Lesson[];
  reviews: Review[];
  is_enrolled: boolean;
  category?: string;
  level?: string;
  duration_hours?: number;
}

export interface MyLearningCourse extends CourseList {
    progress_percentage: number;
}