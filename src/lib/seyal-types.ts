export type UserRole = "client" | "freelancer";

export type DesignThemeId =
  | "modern-indigo"
  | "sunset-coral"
  | "emerald-minimal"
  | "midnight-pro";

export type ExperienceTier = "college-student" | "fresher" | "experienced";

export interface ServicePackageTier {
  tier: "Basic" | "Standard" | "Premium";
  price: number;
  deliveryDays: number;
  revisions: string;
  includes: string;
}

export interface PastProjectItem {
  id: string;
  title: string;
  clientName: string;
  amount: number;
  completedAt: string;
  status: "Completed" | "In Progress";
  rating?: number;
}

export interface FreelancerRecord {
  id: string;
  name: string;
  email: string;
  location: string;
  tier: ExperienceTier;
  tierLabel: string;
  tierDetail: string;
  headline: string;
  areasOfInterest: string[];
  skills: string[];
  hourlyRate: number;
  minProjectPrice: number;
  packages: ServicePackageTier[];
  bio: string;
  portfolioTitle: string;
  portfolioLink: string;
  portfolioSummary: string;
  portfolioImage: string;
  avatarImage?: string;
  introVideoUrl?: string;
  introVideoCaption: string;
  assessmentCompleted: boolean;
  assessmentScore: number;
  starRating: number;
  totalEarnings: number;
  availableBalance: number;
  clientsCount: number;
  pastProjects: PastProjectItem[];
  isCurrentUser?: boolean;
}

export interface ClientRequirements {
  name: string;
  email: string;
  experienceLevel: string;
  preferredLocation: string;
  projectTitle: string;
  requirements: string;
  maxBudget: string;
  onboardingCompleted: boolean;
}

export interface ChatMessage {
  id: string;
  senderRole: UserRole;
  senderName: string;
  text: string;
  timestamp: string;
  attachmentName?: string;
}

export interface ChatThread {
  id: string;
  freelancerId: string;
  freelancerName: string;
  freelancerRole: string;
  clientName: string;
  projectTitle: string;
  messages: ChatMessage[];
}

export interface PaymentRecord {
  id: string;
  title: string;
  counterparty: string;
  amount: number;
  method: "UPI" | "Card" | "Bank Transfer";
  status: "Escrow Funded" | "Released" | "Withdrawn";
  date: string;
  direction: "client-payment" | "freelancer-payout";
}

export interface JobPosting {
  id: string;
  clientName: string;
  clientCompany: string;
  clientExperience: string;
  title: string;
  description: string;
  skills: string[];
  location: string;
  budget: number;
  budgetType: "Fixed" | "Hourly";
  tierRecommended: ExperienceTier | "all";
  postedAt: string;
  status: "Open" | "In Review";
  isUserClientPost?: boolean;
}

export interface JobProposalRequest {
  id: string;
  jobId: string;
  freelancerId: string;
  freelancerName: string;
  proposedPrice: number;
  deliveryDays: number;
  coverNote: string;
  requestedAt: string;
  status: "Requested";
}
