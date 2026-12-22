# Clubify database design

**Phase 1 proposal for review.** No schema, policies, users or storage buckets have been created. The brief requires one persistent Supabase PostgreSQL database, Auth, Storage, server validation, role checks and row level security (RLS). Figma supplies example records and transitions, not a data contract.

## Ownership and identity

Use Supabase Auth as the only password and session authority. Resolve the signed-in user on the server for every read or mutation. The portal picker only selects a destination. Verify the role and club assignment independently of navigation, form values and editable user metadata. A student who belongs to a club gains no committee privileges.

Proposed notation below uses UUID primary keys unless a composite key is named. All user references point to profiles, all club references to clubs. Require foreign keys, creation timestamps and non-null business fields unless explicitly optional. Use time-zone-aware timestamps and display campus time in Asia/Kuala_Lumpur pending confirmation. Keep university identifiers as text.

| Relation | Fields, keys and invariants |
|---|---|
| profiles | id = auth.users.id, display name, optional unique student number, programme and contact fields as applicable, optional avatar path, department, locale, text size and display preferences. Keep login email in Auth. Decide whether the editable email is a separate contact address. |
| roles, user_roles | roles.code is the key with student, committee and admin. Assignment key (user_id, role_code), granted_by and granted_at. Provision through a trusted administrative process only. Multiple roles are a proposal. |
| clubs | id, unique code, name, description, category, campus, contact, social links, optional logo path, active flag, version. Archive instead of deleting historical records. |
| committee_members | Key (club_id, user_id), position, active interval. Require the committee role and an active assignment for the selected club. |
| club_memberships | Key (club_id, student_id), state, joined_at, ended_at. Optional pending and approval states depend on the joining policy. Separate from event participation. |
| proposals | id, club_id, created_by, current revision number, status, version, submitted_at. Draft, pending, changes_requested, rejected or approved. |
| proposal_revisions | Key (proposal_id, revision_no), author, title, optional theme, description, category, venue, start, end, capacity, registration deadline, PDF and optional poster references, submission timestamp. Require a PDF on submission and freeze the revision. Reference the current pair from proposals with a deferred FK. |
| proposal_reviews | id, composite FK to submitted revision, reviewer_id, decision, reason, decided_at. Unique decision per revision. Require nonblank feedback for rejection or requested changes. |
| events | id, unique proposal_id, approved revision FK, title, description, venue, category, start, end, capacity, registration cutoff, poster, published_at, publication state and version. Derive club through proposal. Enforce approved revision at publication. Upcoming and past derive from time. |
| registrations | id, event_id, student_id, status, registered_at, optional cancelled_at. Unique (event_id, student_id). Reuse this row for permitted re-registration. |
| attendance | registration_id as PK, present or absent, marked_by, marked_at. Missing row means unmarked. Restrict to active participants. Eligibility window requires confirmation. |
| feedback | registration_id as PK, rating, optional comment, submitted_at. Require an integer from 1 to 5, past event and present attendance. Figma shows named comments to the organizing club. Confirm disclosure and retention before release. |
| announcements, announcement_reads | id, author, scope, optional club_id and event_id, title, body, draft or published state, published_at. Require both references for event notices and verify the club owns the event. Snapshot active recipients at publication in announcement_recipients keyed by (announcement_id, student_id). University notices reach all students. Read key (announcement_id, user_id), read_at. |
| notifications | id, recipient_id, kind, optional proposal, event or announcement FK, deduplication key unique per recipient, created_at and optional read_at. No sensitive feedback in previews. |
| assets, extraction_jobs | Asset id, uploader, club, unique private object path, MIME type, size, purpose. Job id, source asset, requesting user, status, proposed fields, error category, timestamps. Restrict jobs to the relevant club. Provider remains undecided. |
| audit_entries | id, actor, operation, entity type and id, timestamp and changed state. Append only through trusted transactions. Avoid copies of passwords, documents or participant exports. |

Require positive integer capacity, end after start and a registration cutoff no later than start for publishable events. Drafts may be incomplete. Index referencing columns and frequent lookups, including proposals by status and submission time, club and status, events by publication and start, registrations by event and status and by student, and unread notifications by recipient. Add search indexes after measuring title and club searches.

## Transaction boundaries

1. **Submit.** Check committee scope, lock the proposal, compare the expected version and validate complete fields with Zod and database constraints. Freeze the revision, mark pending and record an admin notification in one transaction. A stale edit must fail without overwriting another submission.
2. **Decide.** Lock the same proposal. Only the current pending revision can receive a decision. Insert the review, update status, audit and notify the committee together. A second reviewer receives a stale-state response. Revisions after rejection or correction create a new numbered version and preserve the prior reason. The rejection rule needs sign-off.
3. **Publish.** Lock and recheck the approved revision and committee assignment. Create or update one linked event. A repeated publish cannot duplicate it. Student discovery requires published state, publication time reached and a valid approval. Filter booking availability separately so full and closed states can be shown. Never expose a private proposal through the student query. Define reapproval rules before enabling material edits.
4. **Register.** A single database transaction locks the event row first. Check identity, student role, approval, publication, time window and existing registration under that lock. Return the existing active booking on a retry. Count active bookings, reject if full, then insert or reactivate and record the notification. Compute remaining capacity from the same source. Never trust a browser count.
5. **Cancel or resize.** Acquire the same event lock before changing registration state, attendance eligibility or capacity. Cancel only the caller's active booking within the allowed window. Repeated cancellation releases no extra seat. Reject a capacity below the active count. Disallow direct writes that bypass this lock protocol.
6. **Report.** Read committed registrations for committee lists and CSV. Apply the same club scope and filters to list and export, restrict columns, escape spreadsheet formulas and audit export attempts. Refresh the student and committee views after commit. Live subscriptions are optional.

## Proposed access matrix

Enable RLS on every exposed table. Default deny anonymous and unmatched access. Apply both row visibility and write checks. Limit column updates through grants or narrow operations. Keep status, reviewer, role and ownership fields out of general profile and form updates.

| Resource | Student | Committee | University admin |
|---|---|---|---|
| Profile and grants | Own safe fields, read own grants | Same, only permitted participant fields through scoped query | Own profile and necessary club contacts. No automatic role-grant right |
| Clubs and memberships | Active directory and self membership subject to approval | Assigned clubs and their members | University club management |
| Proposals, reviews, documents | None | Own clubs, draft and submit only, read decisions | Read submitted revisions, review pending only |
| Events | Published approved projection and own history | Manage assigned clubs within approval rules | Monitor university events |
| Registration and attendance | Own booking and own attendance | Assigned event lists, scoped attendance and export | Aggregate monitoring unless explicitly extended |
| Feedback | Submit own eligible response | Assigned event summaries and permitted comments | No individual responses by default |
| Notices and notifications | Audience-visible published notices, own receipts | Author for own club, read own receipts | University notices, own receipts |
| Audit and extraction | None | Own club job results only | Restricted audit access by separate grant |

Keep privileged credentials server-only. Prefer caller-scoped queries. Any privileged transaction must check the caller explicitly, use a fixed search path and narrowly granted execution rights. Revoke general mutation rights for protected transitions. Avoid recursive assignment policies. Use private Storage objects with ownership and club checks, short-lived signed reads and a separate approved public-poster projection. Validate content, size and file type server-side. Proposal PDF limit is 10 MB and publication poster limit is 5 MB for PNG or JPG. Decide retention, AI consent and deletion rules before real uploads.

## Migration and test plan

Order migrations as identity and scope → clubs and assignments → proposals and decisions → events and participation → communication and assets → transactional operations, grants, RLS and storage policies. Test clean creation and upgrades on disposable databases. Use synthetic development accounts for two students, committees in different clubs, a reviewer and an unassigned user. Seed draft, pending, returned, rejected and approved examples, one unpublished event, a one-seat event, a closed event and a completed event.

Verify concurrent last-seat attempts yield exactly one active registration, duplicate retries preserve counts, and cancellation frees one seat. Test stale decisions, unauthorized club IDs, role self-promotion, guessed private object paths, drafts in discovery, feedback by absent students or nonparticipants and failed transactions leaving no partial notifications. These are planned checks, not executed tests.
