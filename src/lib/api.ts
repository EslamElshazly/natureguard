// Typed client for the NatureGuard Express API. Works on the server and in the browser;
// callers pass the Supabase access token when the request needs a signed-in user.
// Browsers go through the site's own /api/v1 (forwarded by next.config.ts); the server
// talks to the API directly.
function apiBase(): string {
  if (typeof window !== "undefined") return window.location.origin;
  return process.env.API_INTERNAL_URL ?? "http://localhost:4000";
}

export type ApiErrorCode =
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "VALIDATION_ERROR"
  | "PROFILE_INCOMPLETE"
  | "AGE_RESTRICTED"
  | "EVENT_FULL"
  | "ALREADY_JOINED"
  | "INVALID_STATE"
  | "PAYMENT_REQUIRED"
  | "PAYMENT_FAILED"
  | "RESOURCE_NOT_FOUND"
  | "CONFLICT"
  | "RATE_LIMITED"
  | "SERVICE_UNAVAILABLE"
  | "INTERNAL_ERROR"
  | "NETWORK_ERROR";

export class ApiError extends Error {
  constructor(
    readonly code: ApiErrorCode,
    message: string,
    readonly status: number,
    readonly details?: unknown
  ) {
    super(message);
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  token?: string | null;
  body?: unknown;
  query?: Record<string, string | number | undefined>;
};

export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<{ data: T; meta?: PageMeta }> {
  const url = new URL(`/api/v1${path}`, apiBase());
  for (const [key, value] of Object.entries(options.query ?? {})) {
    if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
  }
  let response: Response;
  try {
    response = await fetch(url, {
      method: options.method ?? "GET",
      headers: {
        ...(options.body !== undefined && { "Content-Type": "application/json" }),
        ...(options.token && { Authorization: `Bearer ${options.token}` }),
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      cache: "no-store",
    });
  } catch {
    throw new ApiError("NETWORK_ERROR", "Could not reach the NatureGuard server. Is the backend running?", 0);
  }
  if (response.status === 204) return { data: undefined as T };
  const json = await response.json().catch(() => null);
  if (!response.ok) {
    const error = json?.error;
    throw new ApiError(error?.code ?? "INTERNAL_ERROR", error?.message ?? "Something went wrong", response.status, error?.details);
  }
  return json;
}

// ---- Shapes returned by the API (kept in sync with backend/openapi.json) ----

export type PageMeta = { page: number; pageSize: number; total: number; totalPages: number };
export type ParticipationStatus = "pending_payment" | "confirmed" | "attended" | "cancelled";

export type ApiEvent = {
  id: string;
  type: "hiking" | "camping";
  title: string;
  description: string;
  location: string;
  meetingPoint: string;
  distanceFromCenter: string | null;
  difficulty: "easy" | "moderate" | "hard";
  startsAt: string;
  endsAt: string;
  capacity: number;
  spotsLeft: number;
  feeKurus: number;
  currency: "TRY";
  estimatedSharedCost: { totalKurus: number; perPersonKurus: number | null; isEstimate: true } | null;
  whatsappLink: string | null;
  coverImageUrl: string | null;
  status: "draft" | "published" | "completed" | "cancelled";
  organizer: { id: string; fullName: string };
  tools: string[];
  publishedAt: string | null;
  createdAt: string;
  myParticipation?: { id: string; status: ParticipationStatus; holdExpiresAt: string | null } | null;
};

export type ApiProfile = {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  birthDate: string | null;
  role: "participant" | "organizer" | "admin";
  status: "active" | "suspended";
  isComplete: boolean;
  createdAt: string;
};

export type ApiParticipation = {
  id: string;
  eventId: string;
  status: ParticipationStatus;
  holdExpiresAt: string | null;
  hasCar: boolean;
  needsSeat: boolean;
  cancelReason: string | null;
  createdAt: string;
};

export type ApiMyParticipation = ApiParticipation & {
  event: { id: string; title: string; type: "hiking" | "camping"; startsAt: string; location: string; feeKurus: number; status: string };
};

export type ApiPayment = {
  id: string;
  participationId: string;
  eventId: string;
  amountKurus: number;
  currency: string;
  provider: string;
  status: "pending" | "succeeded" | "failed" | "cancelled" | "refunded" | "refund_required";
  checkoutUrl: string | null;
  createdAt: string;
  completedAt: string | null;
};

export type ApiPerson = { participationId: string; fullName: string; phone: string | null };

export type ApiCar = {
  id: string;
  driver: ApiPerson;
  seats: number;
  taken: number;
  vehicleDescription: string | null;
  plate: string | null;
  notes: string | null;
  passengers: (ApiPerson & { assignmentId: string })[];
};

export type ApiTransport = {
  canManage: boolean;
  me: { participationId: string; hasCar: boolean; needsSeat: boolean } | null;
  cars: ApiCar[];
  otherCars: { id: string; driverName: string; seats: number; free: number }[];
  unassigned: ApiPerson[];
};

export type ApiMeal = {
  id: string;
  name: string;
  description: string;
  estimatedCostKurus: number | null;
  isActive: boolean;
  selectionCount?: number;
  selected?: boolean;
};

export type ApiMeals = {
  meals: ApiMeal[];
  mySelection: { participationId: string; mealIds: string[]; estimatedTotalKurus: number; isEstimate: true } | null;
};

export type ApiMedia = {
  id: string;
  url: string;
  contentType: string;
  uploader: { id: string; fullName: string };
  createdAt: string;
  canRemove: boolean;
};

export type ApiMediaList = { canUpload: boolean; maxBytes: number; contentTypes: string[]; media: ApiMedia[] };

export type ApiUploadTicket = {
  uploadId: string;
  bucket: string;
  path: string;
  contentType: string;
  maxBytes: number;
  expiresAt: string;
};

export type ApiReview = {
  id: string;
  rating: number;
  body: string;
  author: { id: string; fullName: string };
  createdAt: string;
  isHidden?: boolean;
};

export type ApiReviews = {
  average: number | null;
  count: number;
  canReview: boolean;
  myReviewId: string | null;
  reviews: ApiReview[];
};

export function formatTry(kurus: number): string {
  if (kurus === 0) return "Free";
  const lira = kurus / 100;
  return `${lira.toLocaleString("en-US", { minimumFractionDigits: lira % 1 ? 2 : 0, maximumFractionDigits: 2 })} TRY`;
}

/** Friendly text for the stable error codes. */
export function errorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) return "Something went wrong. Please try again.";
  switch (error.code) {
    case "EVENT_FULL":
      return "Sorry, this event is full.";
    case "ALREADY_JOINED":
      return "You already have a booking for this event.";
    case "AGE_RESTRICTED":
      return "You must be at least 18 to join events.";
    case "PROFILE_INCOMPLETE":
      return "Please add your phone number and birth date first.";
    case "UNAUTHORIZED":
      return "Please log in again.";
    case "CONFLICT":
      return error.message;
    default:
      return error.message;
  }
}
