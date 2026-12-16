# ONESUPPORT – UI/UX DESIGN HANDOFF BRIEF

## Objective
Design a polished enterprise support portal that helps business-unit staff find current, verified operational information before contacting Head Office.

## Primary user
Frontline business staff and managers. They are often under time pressure and may know the symptom, product or error code but not the responsible Head Office team.

## Core experience
Search-first, answer-trust-first, routing-second. Keep the primary task obvious on every screen.

## Design principles
1. Search is the hero interaction.
2. Show trust metadata beside every answer: confirmation state, version, validity, owner and source.
3. Explain routing decisions in plain language.
4. Preserve user-entered context when converting a search into a support request.
5. Show one primary owner for each request.
6. Separate public incident updates from private request details.
7. Use progressive disclosure; do not overwhelm frontline users with admin fields.
8. Make all important states understandable without relying on color alone.

## Navigation
- Home / Search
- Knowledge Center
- Guided Support
- My Requests
- Incidents
- Notifications
- Head Office Workspace (role-gated)
- Knowledge & Admin (role-gated)
- Management Dashboard (role-gated)

## Screen specifications
### 1. Home
- Header with product name, user identity and notification entry.
- Large search field with placeholder: “Nhập vấn đề, mã lỗi hoặc bước nghiệp vụ bạn đang gặp…”
- Quick filters: CC, UPL, OD, JarvisX/IT, All business support.
- Popular topics and recently updated FAQs.
- Confirmed active incidents strip.
- Clear CTA: “Tôi chưa tìm thấy câu trả lời”.

### 2. Search results
- Query remains visible and editable.
- Filters: product, category, process step, confirmation status.
- Each result: question, short answer excerpt, product, status, effective date, version.
- Explain match: keyword / synonym / error code / category.
- Show no-result and low-confidence states with safe next steps.

### 3. FAQ detail
- Canonical question and approved answer.
- Strong status label with explanatory text.
- Version, effective dates, last reviewed date, source and owner.
- Attachments and step-by-step images.
- Related FAQs.
- Actions: “Thông tin này hữu ích”, “Vẫn cần hỗ trợ”.
- Expired/pending/conflicting state must visually prevent mistaken reliance.

### 4. Guided support
- Conversational step-by-step classification.
- Product → process step → issue type → error/status code.
- Ask only for missing required fields.
- Show suggested owner, routing reason and information required.
- If ambiguous, ask a clarifying question rather than guessing.

### 5. Create request
- Prefill requester, unit, channel, product, process, FAQ and incident context.
- Ask for concise issue description and minimum evidence.
- Provide privacy guidance near attachment control.
- Show assigned primary owner before submission.
- Confirmation screen with Request ID and next action.

### 6. My requests
- Search and filters.
- List/card with Request ID, topic, owner, status, last update and age.
- Detail timeline with immutable event history.
- Add information, view response, confirm completion or reopen.

### 7. Head Office queue
- Queue filters by one of eight approved owners, status, priority, age and product.
- No generic “Other” queue.
- Request detail with requester context, linked FAQ/incident and internal/public response separation.
- Actions: accept, ask for information, respond, link incident, suggest FAQ update.

### 8. Incident center
- Active incidents with impact and status.
- Incident detail: symptom, affected units, owner, public updates, next update.
- “Tôi cũng gặp” subscription.
- Separate link to create an individual request when a specific case needs investigation.

### 9. Knowledge administration
- FAQ table with status, owner, version, validity and review date.
- Draft/edit, approval workflow, version comparison, publish, supersede, retire.
- Import preview with validation and duplicate detection.

### 10. Routing administration
- Eight approved destinations only.
- Effective-dated mapping matrix.
- Test-routing tool with sample inputs and expected owner.
- Change approval and audit trail.

### 11. Management dashboard
- KPI cards and trends.
- Filters by time, channel, unit, product, owner and status.
- Backlog ageing, SLA, first response, resolution time, routing accuracy, reopen rate, search success and knowledge gaps.
- Clear metric definitions and data freshness.

### 12. Notification center
- Group by request, incident, knowledge and system notice.
- Deep link to record.
- Read/unread and deduplication.

## Visual direction
- Enterprise banking, calm, modern, efficient.
- White and light neutral surfaces.
- Green primary accent inspired by VPBank palette; teal/blue secondary.
- Use official logo and brand assets only if supplied/approved.
- Inter or Segoe UI.
- 8–16px corner radius; restrained shadows.
- Dense tables for admin, spacious cards for frontline.
- Responsive desktop and mobile.

## Required design states
- Loading, empty, no result, low-confidence, error, permission denied.
- FAQ confirmed, partially confirmed, pending, conflicting, expired, archived.
- Ticket new, in progress, waiting for information, information provided, responded, completed, reopened.
- Incident detected, verifying, confirmed, in progress, resolved, closed.
- Routing success, ambiguous, missing data, fallback.
- Notification sent, pending, failed.

## Prototype journeys
1. Search an issue → open a confirmed FAQ → mark resolved.
2. Search no result → answer clarifying questions → route → create request.
3. Head Office requests more information → requester supplies it → support responds → requester completes or reopens.
4. Multiple units report same symptom → verify incident → subscribe → receive update.
5. FAQ owner drafts → multi-level approval → publish new version → old version superseded.

## Design deliverables
- Sitemap
- User-flow diagrams
- Wireframes for all 12 screens
- High-fidelity desktop and mobile screens
- Design tokens and component library
- Clickable prototype
- Interaction/state specifications
- Accessibility and responsive notes
- Handoff annotations for frontend engineering

## Do not
- Present unconfirmed answers as official guidance.
- Invent the eight owner names or routing matrix.
- Create a ninth routing destination or generic “Other” queue.
- Display demo incident counts as live metrics.
- expose customer-sensitive details in shared incident views or notifications.
- Treat UI role switching as access control.
