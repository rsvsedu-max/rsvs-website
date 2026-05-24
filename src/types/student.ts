export type UserRole = "student" | "admin";

export interface Profile {
  id: string;
  full_name: string;
  phone: string | null;
  role: UserRole;
  avatar_url: string | null;
  date_of_birth: string | null;
  address: string | null;
  qualification: string | null;
  created_at: string;
  updated_at: string;
}

export interface Enrollment {
  id: string;
  student_id: string;
  course_id: string;
  enrolled_at: string;
  status: string;
  progress: number;
  course?: {
    id: string;
    slug: string;
    title: string;
    mode: string;
    duration: string | null;
    image_url: string | null;
  };
}

export interface StudyMaterial {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  file_url: string;
  file_type: string;
  sort_order: number;
  created_at: string;
  course?: { title: string; slug: string };
}

export interface StudentNotice {
  id: string;
  title: string;
  content: string;
  published_at: string;
  is_important: boolean;
  attachment_url: string | null;
  audience: string;
}

export interface Payment {
  id: string;
  student_id: string;
  title: string;
  amount: number;
  due_date: string | null;
  paid_at: string | null;
  status: "pending" | "paid" | "overdue";
  invoice_url: string | null;
  created_at: string;
}

export interface DashboardStats {
  enrolledCourses: number;
  materialsCount: number;
  pendingFees: number;
  unreadNotices: number;
}
