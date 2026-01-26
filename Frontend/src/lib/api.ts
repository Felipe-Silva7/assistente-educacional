export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, message: string, body: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

export type TokenResponse = {
  access_token: string;
  token_type: string;
};

export type UserPublic = {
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
};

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

type RequestOptions = {
  token?: string | null;
  signal?: AbortSignal;
};

const DEFAULT_API_BASE_URL = "http://localhost:8000";
const API_V1_PREFIX = "/api/v1";

function resolveApiBaseUrl(): string {
  const fromEnv =
    import.meta.env?.BUN_PUBLIC_API_URL ??
    import.meta.env?.VITE_API_URL ??
    import.meta.env?.PUBLIC_API_URL;
  if (typeof fromEnv === "string" && fromEnv.trim()) {
    return fromEnv.trim().replace(/\/+$/, "");
  }
  return DEFAULT_API_BASE_URL;
}

function toUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;

  const base = resolveApiBaseUrl();

  if (path.startsWith("/")) return `${base}${path}`;
  return `${base}/${path}`;
}

async function parseJsonOrText(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

async function request<T>(path: string, init: RequestInit = {}, options: RequestOptions = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("accept", "application/json");
  headers.set("ngrok-skip-browser-warning", "true");

  if (options.token) {
    headers.set("authorization", `Bearer ${options.token}`);
  }

  let res: Response;
  try {
    res = await fetch(toUrl(path), {
      ...init,
      headers,
      signal: options.signal ?? init.signal,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Falha de conexão com o servidor";
    throw new ApiError(0, message, error);
  }

  if (res.ok) {
    if (res.status === 204) return null as T;
    const data = (await parseJsonOrText(res)) as T;
    return data;
  }

  const errorBody = await parseJsonOrText(res);
  const detail = (() => {
    if (errorBody && typeof errorBody === "object" && "detail" in errorBody) {
      const d = (errorBody as { detail: unknown }).detail;
      if (typeof d === "string") return d;
      try {
        return JSON.stringify(d);
      } catch {
        return String(d);
      }
    }
    return res.statusText || "Request failed";
  })();
  throw new ApiError(res.status, detail, errorBody);
}

export async function loginAccessToken(email: string, password: string, options: RequestOptions = {}): Promise<TokenResponse> {
  const body = new URLSearchParams({
    username: email.trim().toLowerCase(),
    password,
  });

  return request<TokenResponse>(
    `${API_V1_PREFIX}/login/access-token`,
    {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
      },
      body,
    },
    options,
  );
}

export async function getMe(token: string, options: Omit<RequestOptions, "token"> = {}): Promise<UserPublic> {
  return request<UserPublic>(`${API_V1_PREFIX}/users/me`, { method: "GET" }, { ...options, token });
}

export async function updateMe(
  data: Partial<Pick<UserPublic, "full_name" | "institution" | "phone" | "city" | "avatar_url">>,
  token: string,
): Promise<UserPublic> {
  return request<UserPublic>(
    `${API_V1_PREFIX}/users/me`,
    {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    },
    { token },
  );
}

export async function deleteMe(token: string): Promise<boolean> {
  return request<boolean>(`${API_V1_PREFIX}/users/me`, { method: "DELETE" }, { token });
}

export async function createUser(
  input: { name: string; email: string; school: string; password: string },
  options: RequestOptions = {},
): Promise<UserPublic> {
  const payload = {
    email: input.email.trim().toLowerCase(),
    password: input.password,
    full_name: input.name.trim(),
    institution: input.school.trim(),
    is_active: true,
  };

  return request<UserPublic>(
    `${API_V1_PREFIX}/users/`,
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(payload),
    },
    options,
  );
}

// --- Classes API ---
export async function getClasses(token: string, schoolProfileId?: string): Promise<ClassData[]> {
  const query = schoolProfileId ? `?school_profile_id=${schoolProfileId}` : "";
  return request<ClassData[]>(`${API_V1_PREFIX}/classes/${query}`, { method: "GET" }, { token });
}

export async function createClass(
  data: Omit<ClassData, "id">,
  token: string,
): Promise<ClassData> {
  return request<ClassData>(
    `${API_V1_PREFIX}/classes/`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
    { token },
  );
}

export async function updateClass(id: string, data: Partial<ClassData>, token: string): Promise<ClassData> {
  return request<ClassData>(
    `${API_V1_PREFIX}/classes/${id}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
    { token }
  );
}

export async function deleteClass(id: string, token: string): Promise<boolean> {
  return request<boolean>(`${API_V1_PREFIX}/classes/${id}`, { method: "DELETE" }, { token });
}

// --- Activities API ---
export async function getActivities(token: string, schoolProfileId?: string): Promise<ActivityData[]> {
  const query = schoolProfileId ? `?school_profile_id=${schoolProfileId}` : "";
  return request<ActivityData[]>(`${API_V1_PREFIX}/activities/${query}`, { method: "GET" }, { token });
}

export async function createActivity(
  data: Omit<ActivityData, "id">,
  token: string,
): Promise<ActivityData> {
  return request<ActivityData>(
    `${API_V1_PREFIX}/activities/`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
    { token },
  );
}

export async function updateActivity(id: string, data: Partial<ActivityData>, token: string): Promise<ActivityData> {
  return request<ActivityData>(
    `${API_V1_PREFIX}/activities/${id}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
    { token }
  );
}

export async function deleteActivity(id: string, token: string): Promise<boolean> {
  return request<boolean>(`${API_V1_PREFIX}/activities/${id}`, { method: "DELETE" }, { token });
}

// --- Students API ---
export async function getStudents(token: string, schoolProfileId?: string): Promise<StudentData[]> {
  const query = schoolProfileId ? `?school_profile_id=${schoolProfileId}` : "";
  return request<StudentData[]>(`${API_V1_PREFIX}/students/${query}`, { method: "GET" }, { token });
}

export async function createStudent(
  data: Omit<StudentData, "id">,
  token: string,
): Promise<StudentData> {
  return request<StudentData>(
    `${API_V1_PREFIX}/students/`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
    { token },
  );
}

export async function deleteStudent(id: string, token: string): Promise<boolean> {
  return request<boolean>(`${API_V1_PREFIX}/students/${id}`, { method: "DELETE" }, { token });
}

// --- Enrollments API ---
export async function enrollStudent(
  classId: string,
  studentId: string,
  token: string,
  schoolProfileId?: string,
): Promise<EnrollmentData> {
  return request<EnrollmentData>(
    `${API_V1_PREFIX}/enrollments/`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        class_id: classId,
        student_id: studentId,
        status: "active",
        school_profile_id: schoolProfileId,
      }),
    },
    { token },
  );
}

export async function getEnrollments(token: string, schoolProfileId?: string): Promise<EnrollmentData[]> {
  const query = schoolProfileId ? `?school_profile_id=${schoolProfileId}` : "";
  return request<EnrollmentData[]>(`${API_V1_PREFIX}/enrollments/${query}`, { method: "GET" }, { token });
}

// --- Grades API ---
export async function getGrades(token: string, activityId?: string, studentId?: string): Promise<ActivityGradeData[]> {
  const params = new URLSearchParams();
  if (activityId) params.append("activity_id", activityId);
  if (studentId) params.append("student_id", studentId);

  const queryString = params.toString() ? `?${params.toString()}` : "";
  return request<ActivityGradeData[]>(`${API_V1_PREFIX}/activity-grades/${queryString}`, { method: "GET" }, { token });
}

export async function saveGrade(
  data: Omit<ActivityGradeData, "id">,
  token: string,
): Promise<ActivityGradeData> {
  return request<ActivityGradeData>(
    `${API_V1_PREFIX}/activity-grades/`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
    { token },
  );
}

export async function updateGrade(id: string, data: Partial<ActivityGradeData>, token: string): Promise<ActivityGradeData> {
  return request<ActivityGradeData>(
    `${API_V1_PREFIX}/activity-grades/${id}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
    { token }
  );
}

// --- Materials API ---
export async function getMaterials(token: string, schoolProfileId?: string): Promise<MaterialData[]> {
  const query = schoolProfileId ? `?school_profile_id=${schoolProfileId}` : "";
  return request<MaterialData[]>(`${API_V1_PREFIX}/materials/${query}`, { method: "GET" }, { token });
}

export async function createMaterial(
  data: Pick<MaterialData, "title" | "content" | "type" | "school_profile_id"> & {
    unit_id?: string | null;
  },
  token: string,
): Promise<MaterialData> {
  return request<MaterialData>(
    `${API_V1_PREFIX}/materials/`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
    { token },
  );
}

export async function updateMaterial(
  id: string,
  data: Partial<Pick<MaterialData, "title" | "content" | "type" | "unit_id">>,
  token: string,
): Promise<MaterialData> {
  return request<MaterialData>(
    `${API_V1_PREFIX}/materials/${id}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
    { token },
  );
}

export async function deleteMaterial(id: string, token: string): Promise<boolean> {
  return request<boolean>(`${API_V1_PREFIX}/materials/${id}`, { method: "DELETE" }, { token });
}

// --- Reports API ---
export async function getReports(token: string, schoolProfileId?: string): Promise<ReportData[]> {
  const query = schoolProfileId ? `?school_profile_id=${schoolProfileId}` : "";
  return request<ReportData[]>(`${API_V1_PREFIX}/reports/${query}`, { method: "GET" }, { token });
}

// --- School Profiles API ---
export async function getSchoolProfiles(token: string): Promise<SchoolProfileData[]> {
  return request<SchoolProfileData[]>(`${API_V1_PREFIX}/school-profiles/`, { method: "GET" }, { token });
}

export async function createSchoolProfile(
  data: Pick<SchoolProfileData, "name"> & Partial<Pick<SchoolProfileData, "institution" | "city" | "is_default" | "color">>,
  token: string,
): Promise<SchoolProfileData> {
  return request<SchoolProfileData>(
    `${API_V1_PREFIX}/school-profiles/`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
    { token },
  );
}

export async function updateSchoolProfile(
  id: string,
  data: Partial<Pick<SchoolProfileData, "name" | "institution" | "city" | "is_default" | "color">>,
  token: string,
): Promise<SchoolProfileData> {
  return request<SchoolProfileData>(
    `${API_V1_PREFIX}/school-profiles/${id}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
    { token },
  );
}

export async function deleteSchoolProfile(id: string, token: string): Promise<boolean> {
  return request<boolean>(`${API_V1_PREFIX}/school-profiles/${id}`, { method: "DELETE" }, { token });
}

// --- Dashboard API ---
export async function getDashboardOverview(token: string, schoolProfileId?: string): Promise<DashboardOverview> {
  const query = schoolProfileId ? `?school_profile_id=${schoolProfileId}` : "";
  return request<DashboardOverview>(`${API_V1_PREFIX}/dashboard/overview${query}`, { method: "GET" }, { token });
}

export async function generateLesson(payload: unknown): Promise<any> {
  return request<any>(
    `${API_V1_PREFIX}/generate-lesson`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    },
    {},
  );
}

export async function generateSlides(payload: unknown): Promise<any> {
  return request<any>(
    `${API_V1_PREFIX}/generate-slides`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    },
    {},
  );
}
