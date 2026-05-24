export interface Inquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "open" | "replied" | "resolved";
  admin_reply: string | null;
  replied_at: string | null;
  created_at: string;
}

export interface Application {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  date_of_birth: string | null;
  address: string | null;
  course_slug: string | null;
  qualification: string | null;
  document_urls: string[];
  message: string | null;
  status: string;
  created_at: string;
}

export interface AdminNotice {
  id: string;
  title: string;
  content: string;
  published_at: string;
  is_important: boolean;
  is_published: boolean;
  audience: string;
  attachment_url: string | null;
}

export type ExportType =
  | "students"
  | "courses"
  | "payments"
  | "applications"
  | "inquiries"
  | "registrations";
