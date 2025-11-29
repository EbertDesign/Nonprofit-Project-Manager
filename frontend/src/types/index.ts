// User and Auth types
export type UserRole =
  | 'SUPER_ADMIN'
  | 'ORG_ADMIN'
  | 'STAFF'
  | 'VOLUNTEER'
  | 'BOARD_MEMBER'
  | 'DONOR'
  | 'FUNDER';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: UserRole;
  organizationId: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  website?: string;
}

// Campaign types
export type CampaignStatus = 'PLANNING' | 'ACTIVE' | 'REVIEW' | 'COMPLETE' | 'PAUSED' | 'CANCELLED';
export type CampaignType = 'FUNDRAISING' | 'AWARENESS' | 'PROGRAM' | 'GRANT_APPLICATION' | 'EVENT' | 'OTHER';
export type Priority = 'HIGH' | 'MEDIUM' | 'LOW';

export interface Campaign {
  id: string;
  name: string;
  description?: string;
  status: CampaignStatus;
  priority: Priority;
  type: CampaignType;
  startDate?: string;
  endDate?: string;
  budgetAllocated?: number;
  budgetSpent?: number;
  targetAudience: string[];
  successMetrics?: string;
  createdAt: string;
  updatedAt: string;
  organizationId: string;
}

// Task types
export type TaskStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'UNDER_REVIEW' | 'COMPLETE' | 'BLOCKED';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  dueDate?: string;
  timeEstimate?: number;
  approvalRequired: boolean;
  brandComplianceCheck: boolean;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  organizationId: string;
  campaignId?: string;
}

// Collaborator types
export type CollaboratorType = 'STAFF' | 'VOLUNTEER' | 'CONTRACTOR' | 'BOARD_MEMBER';
export type AvailabilityStatus = 'AVAILABLE' | 'BUSY' | 'OFFLINE' | 'AWAY';

export interface Collaborator {
  id: string;
  type: CollaboratorType;
  skills: string[];
  maxWeeklyHours?: number;
  availabilityStatus: AvailabilityStatus;
  contactEmail?: string;
  contactPhone?: string;
  bio?: string;
  activeFrom: string;
  activeTo?: string;
  organizationId: string;
  userId: string;
}

// Content types
export type ContentType =
  | 'SOCIAL_POST'
  | 'BLOG_ARTICLE'
  | 'NEWSLETTER'
  | 'PRESS_RELEASE'
  | 'GRANT_APPLICATION'
  | 'EMAIL_CAMPAIGN'
  | 'VIDEO'
  | 'INFOGRAPHIC'
  | 'CASE_STUDY'
  | 'OTHER';

export type ContentStatus =
  | 'IDEA'
  | 'PLANNING'
  | 'WRITING'
  | 'PRODUCTION'
  | 'EDITING'
  | 'READY_TO_PUBLISH'
  | 'PUBLISHED'
  | 'ARCHIVED';

export type BrandComplianceStatus = 'APPROVED' | 'NEEDS_REVIEW' | 'REJECTED';

export interface Content {
  id: string;
  title: string;
  description?: string;
  type: ContentType;
  status: ContentStatus;
  channels: string[];
  publishDate?: string;
  publishedAt?: string;
  brandComplianceStatus: BrandComplianceStatus;
  createdAt: string;
  updatedAt: string;
  organizationId: string;
  campaignId?: string;
}

// Brand Asset types
export type AssetType =
  | 'LOGO'
  | 'TEMPLATE'
  | 'PHOTO'
  | 'VIDEO'
  | 'BRAND_GUIDE'
  | 'MESSAGING'
  | 'PRESENTATION'
  | 'DOCUMENT'
  | 'OTHER';

export type UsageRights = 'INTERNAL_ONLY' | 'PUBLIC_USE' | 'DONOR_COMMUNICATIONS' | 'PRESS_ONLY' | 'RESTRICTED';

export interface BrandAsset {
  id: string;
  name: string;
  description?: string;
  type: AssetType;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  usageRights: UsageRights;
  version: string;
  approvalStatus: BrandComplianceStatus;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  organizationId: string;
}

// Goal types
export type GoalType =
  | 'FUNDRAISING'
  | 'AWARENESS'
  | 'PROGRAM_IMPACT'
  | 'OPERATIONAL'
  | 'VOLUNTEER_ENGAGEMENT'
  | 'OTHER';

export type GoalStatus = 'ON_TRACK' | 'BEHIND' | 'AT_RISK' | 'COMPLETE' | 'CANCELLED';

export interface Goal {
  id: string;
  name: string;
  description?: string;
  type: GoalType;
  targetMetric?: number;
  currentProgress?: number;
  unit?: string;
  deadline?: string;
  status: GoalStatus;
  createdAt: string;
  updatedAt: string;
  organizationId: string;
}
