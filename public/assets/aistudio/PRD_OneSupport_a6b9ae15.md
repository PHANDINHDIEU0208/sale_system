# ONESUPPORT – PRODUCT & SYSTEM DESIGN REQUIREMENTS PACK
**Version:** 1.1 | **Date:** 17/12/2026 | **Status:** Design baseline – pending Product Owner and IT approval

## 1. Product vision
OneSupport is a centralized Business Support & Knowledge Platform for business units (ĐVKD). It enables staff to:
1. Search all currently available operational information.
2. Read verified answers with source, owner, version and effective dates.
3. Understand whether an answer is confirmed, partially confirmed, pending, conflicting or unavailable.
4. Receive guidance to the correct support route.
5. Submit and track support requests when self-service is insufficient.
6. Follow shared incidents affecting multiple business units.
7. Receive updates and help improve the knowledge base.

**Product principle:** Search first → verified answer → correct routing → resolution → knowledge capture.

## 2. Product Owner decisions captured
The following selections were supplied in the latest decision step:
- Scope: All ĐVKD business support.
- Authentication: Not yet determined; IT consultation required.
- Response model: Combined in-app ticket response and routing to relevant support channels.
- FAQ approval: Multi-level workflow depending on content type.
- Database: Google Sheets for pilot, with an architecture that can migrate to a production database.
- Additional priority: Make existing information searchable and guide ĐVKD to self-service before contacting Head Office.

These are requirements/working decisions, not evidence of IT/security approval.

## 3. Scope
### In scope
- Enterprise knowledge center and FAQ search.
- Product/process/topic taxonomy covering CC, UPL, OD, JarvisX/IT and other ĐVKD business-support topics.
- FAQ lifecycle, approval, effective dates and versioning.
- Situation-based guidance and routing.
- Exactly eight approved support-owner destinations; no ninth destination and no generic “Other” queue.
- Request/ticket creation, assignment, response, history, completion and reopening.
- Shared incident detection, verification, updates and subscriptions.
- Notifications through in-app, Outlook and Teams subject to approved integration.
- Role-based administration, audit trail and management reporting.

### Out of scope for MVP
- Autonomous AI-generated policy answers.
- AI making final routing or policy decisions without human validation.
- Direct processing of customer transactions or changes to core banking records.
- Storing unnecessary customer-identifying information or full customer documents.
- Treating demo data or hard-coded incident counts as live operational data.

## 4. User groups and roles
- CBBH / frontline staff: search, view permitted FAQs, create requests, follow requests/incidents.
- CBQL / business manager: team-level visibility and permitted request actions.
- BDM: monitor channel issues, support routing and escalation, follow unresolved knowledge gaps.
- Support owner (one of eight): process assigned requests, ask for clarification, respond and propose FAQ updates.
- FAQ content owner: draft and maintain knowledge content.
- Approver: approve content according to content-type workflow.
- PTKD / Knowledge administrator: curate, publish, retire and review FAQ content.
- System administrator: manage access, routing configuration and system settings.
- Management: view aggregated operational metrics within authorized scope.

Authorization must be enforced server-side. Hiding a menu or changing a UI role is not authorization.

## 5. Information architecture / sitemap
1. Home
   - Global search
   - Product/topic filters
   - Popular searches and recently updated knowledge
   - Current confirmed incidents and notices
2. Knowledge Center
   - Search results
   - FAQ detail
   - Related FAQs
   - Feedback: helpful / not helpful / unresolved
3. Guided Support
   - Situation selector
   - Product, process step, issue type and error code
   - Recommended next action and required evidence
   - Route explanation
4. Request Center
   - Create request
   - My requests / requests in permitted unit scope
   - Request detail and conversation history
   - Add information / attachments
   - Confirm resolution / reopen
5. Incident Center
   - Current incidents
   - Incident detail and public updates
   - “I am also affected” subscription
6. Communication Center
   - In-app notification inbox
   - Links to Outlook / Teams messages
7. Head Office Workspace
   - Queues by approved support owner
   - Request detail, assignment, clarification, response
   - Incident verification and publishing
8. Knowledge & Admin
   - FAQ master and versions
   - Approval queues
   - Eight-owner directory
   - Routing rules
   - User/role administration
   - Audit and configuration
9. Management Dashboard
   - Volume, backlog, response/resolution time, SLA, routing quality, FAQ effectiveness and incident hotspots

## 6. Functional requirements

### FR-01 Knowledge search (P0)
- Search exact question, keywords, synonyms, product, process step, error code and status code.
- Normalize Vietnamese text and common spelling/diacritic variants.
- Filter by product, category, confirmation status and publication/effective status.
- Return up to three best-matching FAQ suggestions initially; allow users to expand results.
- Show why an FAQ matched (keyword, error code, product/topic).
- Never treat “no search result” as proof that an issue has never occurred.
- If confidence is low, ask a clarifying question or show a safe route; do not invent an answer.

### FR-02 FAQ detail and trust metadata (P0)
Each published FAQ must display:
- FAQ ID, canonical question, approved answer, product, category and process step.
- Confirmation status and publication status.
- Content owner, approving person/role and confirmation date.
- Source/reference and attachments.
- Version, effective-from and effective-to.
- Last reviewed date and next review date where configured.
- Related FAQs and escalation route.
- Feedback action.

Answer states:
- Confirmed: can be used for self-service only when published and currently effective.
- Partially confirmed: clearly mark confirmed vs unresolved portions; do not present as fully approved.
- Pending confirmation: do not present as official guidance.
- Conflicting: show conflict warning and route for resolution; do not silently select one answer.
- No answer: explain that no approved answer is available and guide the user to submit/route a request.
- Expired/retired: not available as current guidance; retain in history for audit.

### FR-03 Guided support and routing (P0)
Classify a support issue using:
- Product: CC, UPL, OD, JarvisX/IT or approved additional taxonomy.
- Process step: issuance, fees/statement, transaction, application, disbursement, repayment, limit, usage, etc.
- Issue type: policy, process, system, access/permission, document, transaction or exception.
- Error/status code, where available.

Routing must:
- Use an approved, versioned routing matrix.
- Resolve to exactly one primary destination among the eight approved support owners.
- Explain why that destination was selected.
- Show required information/evidence before submission.
- Ask for clarification when mapping is ambiguous.
- Never create a ninth destination or a generic “Other” queue.
- Support a controlled fallback within the eight approved destinations, only after the Product Owner approves the fallback rule.
- Keep BDM visibility/coordination as a separate role or escalation path, not an unapproved ninth destination.

The eight real owner identities and official mapping are pending confirmation. Any demo owner IDs are placeholders only.

### FR-04 Request / ticket management (P0)
Create a request from the search/guided-support context and prefill known fields.
Required fields:
- Request ID (system-generated unique ID)
- Requester identity and authorized business unit
- Channel/business unit
- Product, process step and issue type
- Description and error/status code if applicable
- Related FAQ and incident IDs, if any
- Primary owner (one of eight)
- Priority and SLA due date based on approved policy
- Created/updated timestamps
- Attachments subject to security controls

Proposed states:
New → In Progress → Waiting for Information → Information Provided → Responded → Completed; Reopened is a controlled transition.
Every transition records actor, role, timestamp, previous/new state and comment.
Users can view, search and filter requests only within their authorization scope.
Support owners can accept, request clarification, respond, link an incident and propose knowledge updates.
Users can confirm resolution or reopen with a reason.
A shared incident does not automatically close individual requests.

### FR-05 Shared incident intelligence (P1; basic detection can be piloted)
- Aggregate reports by product, process step, error code, symptom and time window.
- Deduplicate likely related reports while preserving individual requests.
- “I am also affected” subscribes the user/unit to incident updates without creating a duplicate ticket.
- Support owners verify before an incident is published as confirmed.
- Public incident messages must not expose customer or employee-sensitive details.
- Incident states: Detected → Verifying → Confirmed → In Progress → Resolved → Closed.
- Track affected units, timestamps, owner, updates, next update time and resolution.
- Proposed pilot alert: three distinct business units within 60 minutes triggers internal verification; five distinct units may trigger a visible notice after owner confirmation. These thresholds are pilot assumptions, not approved policy.

### FR-06 Notifications (P1)
Events:
- New request assigned.
- Request accepted.
- Clarification requested.
- Information supplied.
- Response published.
- Request completed/reopened.
- New/updated incident relevant to user.
- FAQ published or approaching expiry.
Channels: in-app first; Outlook and Teams only after integration/security approval.
Notifications should be deduplicated, link to the correct record and avoid exposing sensitive details.
Keep a notification delivery log and retry/error status.

### FR-07 Knowledge administration and approval (P0)
- Import CSV/XLSX with validation and import preview.
- Create/edit/draft FAQ.
- Maintain synonyms, keywords, attachments and source references.
- Configure content-type-specific multi-level approval.
- Publish only after required approval.
- Version every published change; never overwrite historical approved content.
- Schedule effective dates and expiry/review reminders.
- Retire or supersede content while preserving history.
- Maintain change audit: who, what, when, reason and before/after version.
- Detect duplicate or conflicting FAQ candidates for human review.

### FR-08 Management dashboard (P1)
Metrics:
- Search volume and search success.
- Self-service resolution rate (based on explicit feedback/verified outcome, not raw searches).
- Request volume and backlog.
- First response time and resolution time.
- SLA compliance against approved SLA policy.
- First-time routing accuracy.
- Reopen rate.
- Incident volume and affected units.
- FAQ coverage, freshness and unresolved knowledge gaps.
Filters: date, channel, business unit, product, process step, issue type, owner and status.
Show data freshness and metric definitions.

### FR-09 Security, identity and audit (P0)
- Confirm approved authentication/SSO approach with VPBank IT.
- Enforce server-side role and record-level authorization.
- Least-privilege access; no broad direct access to source Sheets for all business units.
- Audit critical reads/changes as required by security policy, and all administrative changes.
- Validate and scan attachments according to enterprise policy.
- Minimize customer data; mask/redact sensitive information.
- Define retention, deletion, backup, recovery and incident response policies.
- Do not use demo role-switching as authentication.

## 7. Routing and support operating model
Four support layers:
- Layer 0: self-service through current, confirmed FAQ.
- Layer 1: BDM channel coordination for policy/unclear/unconfirmed cases, according to approved process.
- Layer 2: specialized operational support owners where the approved FAQ/routing matrix specifies them.
- Layer 3: ITSM for system incidents, using approved ITSM categories and procedures.

These layers are an operating model, not additional routing destinations. Ticket primary assignment remains one of the eight approved owners.

## 8. Data model
Core logical tables:
1. FAQ_MASTER
2. FAQ_VERSION
3. ROUTING_MASTER (exactly eight approved owners)
4. ROUTING_RULES
5. SUPPORT_REQUESTS
6. REQUEST_HISTORY
7. INCIDENT_MASTER
8. INCIDENT_LINKS
9. USER_MASTER
10. NOTIFICATION_LOG
Recommended later additions: FAQ_FEEDBACK, AUDIT_LOG, NOTIFICATION_QUEUE, SYSTEM_CONFIG, ATTACHMENT_METADATA.

### Key data dictionary
**FAQ_MASTER:** FAQ_ID, PRODUCT, CATEGORY, SUB_CATEGORY, PROCESS_STEP, QUESTION, KEYWORDS, SYNONYMS, ANSWER, OWNER_UNIT, CONFIRM_STATUS, PUBLISH_STATUS, APPROVER, APPROVED_DATE, SOURCE, VERSION_CURRENT, VALID_FROM, VALID_TO, LAST_REVIEWED_AT, NEXT_REVIEW_AT, ATTACHMENT_URL, CREATED_AT, UPDATED_AT.

**ROUTING_MASTER:** OWNER_ID, OWNER_NAME, OWNER_UNIT, CONTACT_CHANNEL, ACTIVE_FLAG, EFFECTIVE_FROM, EFFECTIVE_TO. Must contain exactly eight approved active destinations for the configured scope.

**ROUTING_RULES:** RULE_ID, PRODUCT, PROCESS_STEP, ISSUE_TYPE, ERROR_CODE, OWNER_ID, REQUIRED_FIELDS, PRIORITY, ACTIVE_FLAG, EFFECTIVE_FROM, EFFECTIVE_TO, RULE_VERSION.

**SUPPORT_REQUESTS:** REQUEST_ID, CREATED_BY, BUSINESS_UNIT, CHANNEL, PRODUCT, PROCESS_STEP, ISSUE_TYPE, DESCRIPTION, ERROR_CODE, FAQ_ID, INCIDENT_ID, OWNER_ID, STATUS, PRIORITY, SLA_POLICY_ID, SLA_DUE_AT, FIRST_RESPONSE_AT, RESOLVED_AT, CREATED_AT, UPDATED_AT.

**REQUEST_HISTORY:** HISTORY_ID, REQUEST_ID, ACTION_TYPE, OLD_STATUS, NEW_STATUS, ACTION_BY, ACTION_ROLE, ACTION_CONTENT, ATTACHMENT_REFERENCE, ACTION_TIMESTAMP.

**INCIDENT_MASTER:** INCIDENT_ID, TITLE, PRODUCT, PROCESS_STEP, ERROR_CODE, SYMPTOM, STATUS, OWNER_ID, DETECTED_AT, CONFIRMED_AT, RESOLVED_AT, AFFECTED_UNIT_COUNT, PUBLIC_MESSAGE, NEXT_UPDATE_AT.

**INCIDENT_LINKS:** INCIDENT_ID, REQUEST_ID, LINK_TYPE, CREATED_AT, CREATED_BY.

**USER_MASTER:** USER_ID, DISPLAY_NAME, EMAIL/LOGIN_IDENTIFIER, BUSINESS_UNIT, CHANNEL, ROLE, ACTIVE_FLAG, ACCESS_SCOPE.

**NOTIFICATION_LOG:** NOTIFICATION_ID, EVENT_TYPE, RECORD_ID, RECIPIENT_ID, CHANNEL, DELIVERY_STATUS, CREATED_AT, SENT_AT, ERROR_CODE.

All IDs must be stable and unique; do not use row number as primary key. Keep audit/history append-only where practical.

## 9. UI/UX design brief
### Design direction
- Professional enterprise banking support portal.
- White/light neutral canvas, green primary accent inspired by VPBank; teal/blue secondary accents.
- Use the official brand system only if approved; do not invent or misuse official logos.
- Typography: Inter or Segoe UI.
- Desktop-first responsive layout, optimized for 1440px and mobile.
- Clear hierarchy, high contrast, keyboard accessibility, concise Vietnamese labels.
- Search is the primary action; avoid excessive modals and decorative cards.

### Main screens
1. Home/search: prominent search, category filters, recent knowledge, popular searches, confirmed incidents.
2. Search results: relevance, matched terms, confirmation/effective badges, filters.
3. FAQ detail: answer, status, version, effective dates, source, owner, attachments, related FAQ, helpful feedback, “still need help”.
4. Guided support: issue classification, clarifying questions, routing explanation and required evidence.
5. Create request: prefilled context, minimum required fields, safe attachment guidance.
6. My requests: status, owner, latest response, history and actions.
7. Head Office queue: filter by owner/status/priority/age; request detail and response composer.
8. Incident center: active incidents, impact, updates, follow action.
9. Knowledge admin: FAQ list, draft, approval, version diff, publish/retire.
10. Routing admin: eight-owner directory and effective-dated routing matrix.
11. Dashboard: operational KPIs and drill-downs.
12. Notifications: event inbox with deep links.

### UX microcopy
- Search placeholder: “Nhập vấn đề, mã lỗi hoặc bước nghiệp vụ bạn đang gặp…”
- Empty search: “Chưa tìm thấy hướng dẫn đã được xác nhận. Hãy bổ sung thông tin để hệ thống xác định đúng đầu mối.”
- Expired FAQ: “Nội dung này đã hết hiệu lực và không được dùng làm hướng dẫn hiện hành.”
- Pending FAQ: “Thông tin đang chờ xác nhận. Vui lòng không sử dụng như chính sách chính thức.”
- Routing: “Đầu mối đề xuất” plus a clear reason and required information.
- Ticket success: “Yêu cầu đã được ghi nhận” with Request ID and next step.

## 10. Non-functional requirements
Initial targets to validate in pilot:
- Search response target <3 seconds under agreed pilot load.
- Responsive desktop/mobile.
- Data integrity and concurrency-safe ticket creation.
- Auditability and traceability.
- Backup and recovery.
- Accessible interaction and keyboard navigation.
- Maintainable configuration without code changes for routine routing/FAQ updates.
- Capacity, quota and performance testing before production.

## 11. Technology architecture
Preferred pilot stack from prior project decisions:
- Google Apps Script: web app and server-side business logic.
- Google Sheets: pilot data store, with repository/data-access abstraction to enable migration.
- Outlook: email notifications subject to approved Microsoft integration.
- Teams: channel/workflow notifications subject to tenant permissions.
- HTML/CSS/JavaScript frontend.

Critical caveats:
- Google Apps Script MailApp does not automatically send as a VPBank Outlook identity.
- Teams integration and tenant permissions are unverified.
- Apps Script quotas, concurrent usage, network access and security posture must be assessed by IT.
- Do not deploy production customer data until information security and data governance approve the design.
- For higher volume or stronger transactional guarantees, migrate to an approved database/backend.

## 12. Acceptance criteria
1. Search returns relevant FAQ by question, keyword, synonym and error code.
2. Filters correctly restrict product/category/status.
3. Every answer shows confirmation, publication status, source, version and effective dates.
4. Expired/retired answers are not presented as current guidance.
5. Pending/conflicting answers are clearly flagged and routed safely.
6. No result triggers clarification or guided routing, not a fabricated answer.
7. Request creation generates a unique ID and persists all required fields.
8. Routing assigns exactly one of the eight approved owners; no ninth or “Other” queue.
9. Ambiguous routing asks for clarification.
10. Every ticket status change creates a history record.
11. Unauthorized users cannot view or change records outside scope.
12. Incident subscriptions do not create duplicate tickets.
13. Incident resolution does not automatically close linked individual requests.
14. FAQ publication requires configured approvals and creates a new version.
15. Dashboard metrics reconcile to source records and show definitions/freshness.
16. Notifications link to the correct record and do not expose sensitive data.
17. Concurrent request creation does not create duplicate IDs or lose records.

## 13. KPI framework
- Search success rate = searches with relevant result / total searches.
- Self-service resolution rate = searches explicitly confirmed resolved / eligible searches with outcome.
- First-time routing accuracy = requests not rerouted / requests assigned.
- First response time = first support response timestamp − request created timestamp.
- Resolution time = completed timestamp − created timestamp.
- SLA compliance = eligible requests completed within approved SLA / eligible requests due.
- Reopen rate = reopened requests / responded or completed requests.
- Knowledge coverage = recurring issue categories with current confirmed FAQ / identified recurring issue categories.
Targets should be set only after baseline measurement and SLA policy approval.

## 14. Delivery plan
**Phase 0 – Foundation:** validate FAQ inventory, 8 owner identities, routing matrix, approval rules, SSO/security, integration feasibility.
**Phase 1 – MVP:** knowledge search, FAQ detail, guided routing, ticketing, Head Office queue, admin, audit and role controls.
**Phase 2 – Operations:** incident intelligence, notifications, dashboard and SLA analytics.
**Phase 3 – AI enablement:** semantic search, assisted classification and knowledge-gap recommendations with human approval.

## 15. Open decisions / dependencies
- Confirm official eight support-owner names, contact channels and routing rules.
- Reconcile source inventory: prior handover mentions Q&A version 14 and 148 FAQ in the HTML source; validate the actual canonical file, count, completeness and effective status.
- Confirm approved identity/SSO mechanism.
- Confirm data classification, storage, retention and attachment policy.
- Confirm Outlook and Teams integration path and permissions.
- Confirm SLA definitions, business hours, priority rules and escalation policy.
- Confirm approval matrix by FAQ content type.
- Confirm pilot user groups, expected concurrent users and load.
- Confirm whether Google Sheets is approved for the intended pilot data.

## 16. Design handoff checklist
- [ ] Sitemap and navigation
- [ ] User flows for four core journeys
- [ ] Low-fidelity wireframes for 12 screens
- [ ] Design tokens and component library
- [ ] Search states: empty, loading, results, no result, error
- [ ] FAQ states: confirmed, partial, pending, conflicting, expired
- [ ] Ticket states and transition permissions
- [ ] Routing ambiguity and fallback states
- [ ] Incident states and subscription states
- [ ] Role-based variants
- [ ] Responsive breakpoints and accessibility
- [ ] Clickable prototype
- [ ] Design QA against acceptance criteria
