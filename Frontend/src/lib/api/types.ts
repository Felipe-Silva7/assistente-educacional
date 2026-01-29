export interface UserPublic {
  id: string;
  email: string;
  is_active: boolean;
  full_name?: string | null;
  institution?: string | null;
  phone?: string | null;
  city?: string | null;
  avatar_url?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface ClassData {
  id: string;
  name: string;
  subject?: string;
  school_level: string;
  grade_year: number;
  school_year: number;
  created_at?: string;
  updated_at?: string;
  studentsCount?: number;
  schedule?: string;
  color?: string;
  description?: string;
  school_profile_id?: string;
}

export interface ActivityData {
  id: string;
  title: string;
  type: string;
  subject?: string;
  school?: string;
  class_id: string;
  due_date?: string;
  status: string;
  description?: string;
  created_at?: string;
  updated_at?: string;
  school_profile_id?: string;
}

export interface StudentData {
  id: string;
  full_name: string;
  email?: string;
  registration_code?: string;
  school_profile_id?: string;
}

export interface EnrollmentData {
  id: string;
  class_id: string;
  student_id: string;
  status?: string;
  school_profile_id?: string;
}

export interface ActivityGradeData {
  id?: string;
  activity_id: string;
  student_id: string;
  score?: number;
  feedback?: string;
  status: string;
  school_profile_id?: string;
}

export interface MaterialData {
  id: string;
  title: string;
  content: string;
  type: string;
  unit_id?: string | null;
  created_at?: string;
  updated_at?: string;
  school_profile_id?: string;
}

export interface ReportData {
  id: string;
  title: string;
  content: string;
  class_id?: string | null;
  discipline_id?: string | null;
  unit_id?: string | null;
  kind?: string;
  created_at?: string;
  updated_at?: string;
  school_profile_id?: string;
}

export interface SchoolProfileData {
  id: string;
  name: string;
  institution?: string | null;
  city?: string | null;
  is_default: boolean;
  color?: string | null;
  user_id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface DashboardOverview {
  stats: {
    students: number;
    classes: number;
    activities: number;
    completion_rate: number;
    total_enrollments: number;
    total_submissions: number;
    expected_submissions: number;
  };
  recent_activities: Array<{
    id: string;
    title: string;
    class_name: string;
    due_date?: string;
    status: string;
    submissions: number;
    total_students: number;
  }>;
  top_classes: Array<{
    id: string;
    name: string;
    subject?: string;
    students_count: number;
    color?: string;
  }>;
}

export type TokenResponse = {
  access_token: string;
  token_type: string;
};

export interface PerformanceTrend {
  label: string;
  score: number;
  participation: number;
}

export interface SubjectPerformance {
  subject: string;
  score: number;
  trend: string;
  color: string;
}

export interface StudentRanking {
  student_id: string;
  name: string;
  class_name: string;
  score: number;
  participation: number;
  activities_completed: number;
}

export interface AnalyticsReport {
  overall: {
    average_score: number;
    completion_rate: number;
    total_students: number;
    total_activities: number;
    performance_trend_direction: "up" | "down" | "stable";
  };
  performance_trends: PerformanceTrend[];
  subjects: SubjectPerformance[];
  rankings: {
    top_students: StudentRanking[];
    attention_needed: StudentRanking[];
  };
  insights: string[];
  recommendations: string[];
}

