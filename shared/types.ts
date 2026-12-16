export type ProductCode = 'CC' | 'UPL' | 'OD' | 'JarvisX/IT' | 'Chung ĐVKD';

export type IssueType =
  | 'Chính sách'
  | 'Quy trình'
  | 'Hệ thống'
  | 'Phân quyền'
  | 'Chứng từ'
  | 'Giao dịch'
  | 'Ngoại lệ';

export type Role =
  | 'CBBH'
  | 'CBQL'
  | 'BDM'
  | 'SUPPORT_OWNER'
  | 'FAQ_OWNER'
  | 'APPROVER'
  | 'PTKD'
  | 'ADMIN'
  | 'MANAGEMENT';

export type ConfirmStatus =
  | 'Confirmed'
  | 'Partially Confirmed'
  | 'Pending'
  | 'Conflicting'
  | 'No Answer'
  | 'Expired';

export type PublishStatus =
  | 'Draft'
  | 'In Review'
  | 'Approved'
  | 'Published'
  | 'Superseded'
  | 'Retired';

export type FaqContentType = 'Policy' | 'Process' | 'System/IT' | 'General';

export type RequestStatus =
  | 'New'
  | 'In Progress'
  | 'Waiting for Information'
  | 'Information Provided'
  | 'Responded'
  | 'Completed'
  | 'Reopened';

export type RequestPriority = 'Normal' | 'High' | 'Urgent';

export type IncidentStatus =
  | 'Detected'
  | 'Verifying'
  | 'Confirmed'
  | 'In Progress'
  | 'Resolved'
  | 'Closed';

export interface FaqApprovalStep {
  stepOrder: number;
  requiredRole: Role;
  status: 'Pending' | 'Approved' | 'Rejected';
  actedBy?: string;
  actedAt?: string;
  comment?: string;
}

export interface FaqRecord {
  faqId: string;
  product: ProductCode;
  category: string;
  subCategory: string;
  processStep: string;
  contentType: FaqContentType;
  question: string;
  keywords: string[];
  synonyms: string[];
  errorCodes: string[];
  answer: string;
  confirmedPortion?: string;
  unresolvedPortion?: string;
  conflictNote?: string;
  ownerUnit: string;
  confirmStatus: ConfirmStatus;
  publishStatus: PublishStatus;
  approver: string;
  approvedDate: string;
  source: string;
  versionCurrent: number;
  versionLabel?: string;
  operationalStatus?: string;
  applicableScope?: string;
  contactChannel?: string;
  notes?: string;
  validFrom: string;
  validTo: string;
  lastReviewedAt: string;
  nextReviewAt: string;
  attachmentTitles: string[];
  relatedFaqIds: string[];
  defaultOwnerId: string;
  approvalChain: FaqApprovalStep[];
  createdAt: string;
  updatedAt: string;
}

export interface FaqVersionRecord {
  versionId: string;
  faqId: string;
  versionNumber: number;
  question: string;
  answer: string;
  confirmStatus: ConfirmStatus;
  publishStatus: PublishStatus;
  source: string;
  validFrom: string;
  validTo: string;
  changedBy: string;
  changeReason: string;
  createdAt: string;
}

export interface RoutingOwner {
  ownerId: string;
  ownerName: string;
  ownerUnit: string;
  contactChannel: string;
  isPilotPlaceholder: boolean;
  activeFlag: boolean;
  effectiveFrom: string;
  effectiveTo: string;
}

export interface RoutingRule {
  ruleId: string;
  product: ProductCode;
  processStep: string;
  issueType: IssueType;
  errorCodePattern: string;
  ownerId: string;
  requiredFields: string[];
  priority: RequestPriority;
  reasonTemplate: string;
  clarifyingPrompt?: string;
  clarifyingOptions?: { label: string; ownerId: string; reason: string }[];
  isFallback?: boolean;
  activeFlag: boolean;
  effectiveFrom: string;
  effectiveTo: string;
  ruleVersion: number;
}

export interface SupportRequest {
  requestId: string;
  createdBy: string;
  requesterName: string;
  businessUnit: string;
  channel: string;
  product: ProductCode;
  processStep: string;
  issueType: IssueType;
  title: string;
  description: string;
  errorCode: string;
  evidenceFields: Record<string, string>;
  attachmentNames: string[];
  faqId?: string;
  incidentId?: string;
  ownerId: string;
  initialOwnerId: string;
  status: RequestStatus;
  priority: RequestPriority;
  slaPolicyId: string;
  slaDueAt: string;
  firstResponseAt?: string;
  resolvedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface RequestHistoryRecord {
  historyId: string;
  requestId: string;
  actionType:
    | 'CREATE'
    | 'ACCEPT'
    | 'REQUEST_INFO'
    | 'PROVIDE_INFO'
    | 'RESPOND'
    | 'INTERNAL_NOTE'
    | 'REASSIGN'
    | 'LINK_INCIDENT'
    | 'COMPLETE'
    | 'REOPEN';
  oldStatus: RequestStatus | null;
  newStatus: RequestStatus;
  actionBy: string;
  actionByName: string;
  actionRole: Role;
  actionContent: string;
  visibility: 'public' | 'internal';
  attachmentReference?: string;
  actionTimestamp: string;
}

export interface IncidentUpdate {
  updateId: string;
  message: string;
  postedBy: string;
  postedAt: string;
}

export interface IncidentRecord {
  incidentId: string;
  title: string;
  product: ProductCode;
  processStep: string;
  errorCode: string;
  symptom: string;
  status: IncidentStatus;
  ownerId: string;
  detectedAt: string;
  confirmedAt?: string;
  resolvedAt?: string;
  affectedUnits: string[];
  subscriberUserIds: string[];
  publicMessage: string;
  nextUpdateAt: string;
  updates: IncidentUpdate[];
}

export interface IncidentLink {
  incidentId: string;
  requestId: string;
  linkType: 'PRIMARY' | 'RELATED';
  createdAt: string;
  createdBy: string;
}

export interface UserAccount {
  userId: string;
  displayName: string;
  email: string;
  businessUnit: string;
  channel: string;
  role: Role;
  assignedOwnerId?: string;
  activeFlag: boolean;
  accessScope: 'SELF' | 'UNIT' | 'CHANNEL' | 'OWNER_QUEUE' | 'ALL';
}

export interface NotificationRecord {
  notificationId: string;
  eventType:
    | 'REQUEST_ASSIGNED'
    | 'REQUEST_ACCEPTED'
    | 'CLARIFICATION_REQUESTED'
    | 'INFO_PROVIDED'
    | 'RESPONSE_PUBLISHED'
    | 'REQUEST_COMPLETED'
    | 'REQUEST_REOPENED'
    | 'INCIDENT_UPDATED'
    | 'FAQ_PUBLISHED'
    | 'FAQ_EXPIRING';
  category: 'request' | 'incident' | 'knowledge' | 'system';
  title: string;
  summary: string;
  recordId: string;
  targetView: string;
  recipientId: string;
  channel: 'IN_APP' | 'OUTLOOK_PENDING' | 'TEAMS_PENDING';
  deliveryStatus: 'SENT' | 'PENDING' | 'FAILED';
  isRead: boolean;
  dedupKey: string;
  createdAt: string;
  sentAt?: string;
  errorCode?: string;
}

export interface FaqFeedbackRecord {
  feedbackId: string;
  faqId: string;
  userId: string;
  businessUnit: string;
  outcome: 'helpful' | 'not_helpful' | 'unresolved';
  comment?: string;
  createdAt: string;
}

export interface SearchLogRecord {
  searchId: string;
  query: string;
  normalizedQuery: string;
  productFilter: string;
  resultCount: number;
  topFaqId?: string;
  userId: string;
  businessUnit: string;
  createdAt: string;
}

export interface AuditLogRecord {
  auditId: string;
  actorId: string;
  actorName: string;
  actorRole: Role;
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
  beforeJson?: string;
  afterJson?: string;
  createdAt: string;
}

export interface SearchResultItem {
  faq: FaqRecord;
  score: number;
  matchedReasons: string[];
  confidence: 'high' | 'medium' | 'low';
  isEffectiveNow: boolean;
}

export interface RoutingEvaluationResult {
  status: 'matched' | 'ambiguous' | 'fallback' | 'missing_data';
  owner?: RoutingOwner;
  rule?: RoutingRule;
  reason: string;
  requiredFields: string[];
  priority: RequestPriority;
  clarifyingQuestion?: string;
  clarifyingOptions?: { label: string; owner: RoutingOwner; reason: string }[];
  missingInputs?: string[];
}

export interface ContactChannelItem {
  id: string;
  unitName: string;
  emails?: string[];
  phones?: string[];
  portalUrl?: string;
  scopeOrNote?: string;
  slaLinks?: { label: string; url: string }[];
}

export interface ContactGroup {
  groupId: string;
  orderNumber: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  sourceRef: string;
  filterKey: 'bdm' | 'product' | 'cancel' | 'cpc' | 'itsm' | 'card-center';
  relatedOwnerIds: string[];
  relatedProduct?: ProductCode;
  relatedFaqCategories: string[];
  suggestedSearchQuery: string;
  importantNotices: string[];
  items: ContactChannelItem[];
  extraFlows?: { flow: string; handler: string }[];
}

export interface EnrichedContactGroup extends ContactGroup {
  matchedFaqCount: number;
  sampleFaqs: Pick<FaqRecord, 'faqId' | 'question' | 'product' | 'category' | 'confirmStatus'>[];
  routingOwners: RoutingOwner[];
}

