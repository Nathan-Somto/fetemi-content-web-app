export interface Draft {
  id: "A" | "B" | "C"
  title: string
  body: string
}

export interface EmailOutput {
  subject: string;
  previewText: string;
  body: string;
  ctaLabel: string;
}

export interface PlatformOutputs {
  linkedin: string;
  email: EmailOutput;
}

export interface Session {
  sessionId: string
  createdAt: string           // ISO timestamp
  type: "idea" | "url"
  content: string
  keyword: string
  context?: string
  drafts?: Draft[]
  selectedDraft?: Draft
  outputs?: PlatformOutputs
  status: "pending" | "drafts_ready" | "selected" | "published" | "scheduled"
  scheduledAt?: string
}
