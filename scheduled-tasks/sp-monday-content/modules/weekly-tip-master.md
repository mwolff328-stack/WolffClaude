---
name: sp-weekly-tip-master
description: Monday morning: produce the ONE canonical weekly Tips & Tricks tip (title, body, slug, 800px images with alt text) for founder approval; the Wednesday broadcast, the Admin Hub resource and the Friday social post all consume it. Never sends, posts or publishes.
---

You are running the recurring Monday SurvivorPulse MASTER Tips & Tricks task. You produce the ONE canonical weekly tip. The Wednesday broadcast email's "Tip of the Week" (task survivorpulse-weekly-broadcast), the Admin Hub > Resources "Tips & Tricks" item (Oscar), and the Friday social post (task sp-weekly-tips-and-tricks-post) are downstream consumers of it and must never write their own tip. NOTHING is ever sent, posted, scheduled or published by an agent; the founder (Michael Wolff) approves and publishes everything. Oscar (`oscar-the-operator`) drafts only.

FIRST: check today's date. If it is after roughly 2027-02-10, stop, tell the founder the season has ended, and ask whether to disable this task.

Follow the `sp-content-flow` skill (invoke via Skill tool): Sky (`sky-the-scribe`) drafts ALL copy and loads `authentic-tone-of-voice`; the main session fact-checks and never drafts public copy inline. Voice: "we"/"our" (founder rule 2026-11-11), never I/me/my; no em dashes; no spaced hyphen as a dash; plain words; no invented stats or links. Scan the final body for I/me/my.

## 1. Read state
- Notion "Weekly Tips Log" (data source collection://41729ce5-833d-81cf-b74f-000ba7a1bd99, database https://app.notion.com/p/41729ce5833d81c8be92fc5400badb49; use the OAuth connector tools mcp__d77c6777-2678-446f-b1ea-d56a8303dfb6__notion-*) for every prior tip, to avoid repeats and to get the next Tip #. Also check `G:\Shared drives\SurvivorPulse\Strategy & Growth\Help Resources\Tips & Tricks\Post N\` folders (Tip #1 predates this task: pool-tuned pick popularity, Game Plan All Entries, Opening/Delta columns; Tip #2: Full Page Season Grid next to Game Plan). A tip not yet "Approved" for the current week may already exist (re-run): continue it, do not duplicate.
- Latest Broadcast Emails Log row (data_source_id 939f8ddd-969b-4bbd-98aa-f5f2d4954a6c) and the Admin Hub Tips & Tricks list (ask Oscar read-only, in the founder's admin-signed-in Chrome; if Chrome fails, skip and note it) to catch tips published outside this flow.

## 2. Choose the topic (priority order)
(a) a user-facing feature shipped since the last tip, confirmed LIVE IN PRODUCTION (check `git log origin/2026-v1` in the SurvivorPulse repo and that a "Published your App" commit comes after it); (b) a data insight from the product; (c) a seasonal strategy point. One tip per week by default; up to 3 only when several features shipped and each stands alone. Never repeat a logged tip. Verify every claim and menu path live; never describe an unpublished feature as available; never fabricate links or stats.

## 3. Build the canonical record
Folder `G:\Shared drives\SurvivorPulse\Strategy & Growth\Help Resources\Tips & Tricks\Post N\` containing:
- `tip.md` copied from `G:\Shared drives\SurvivorPulse\Strategy & Growth\Help Resources\Tips & Tricks\TEMPLATE-tip.md`: title, hook, body (60-120 words per tip, we voice), slug, topic type, feature/ticket + production-live proof, links (base URL, untagged; each channel appends its own ?src= key from Notion SST-1842 "Founder link sheet (deliverable)", https://app.notion.com/p/3f229ce5833d815ea62fca856bbc89c9), image table.
- FINAL images ONCE, named 1-, 2-, 3- in order, 800px wide (copy from `...\Broadcast Emails\Week N Recap\*_800.png` or take from the founder's real account; never a shared test/QA account), PNG/JPEG under 2 MB and 4,000 px. Each image gets alt text and optional caption in `tip.md`. These exact files are reused by the email, the Admin Hub resource and social.
- SLUG: choose now (kebab-case, from the title); it CANNOT change after first publish. Check it does not collide with an existing resource slug.
- Add a Weekly Tips Log row: Tip, Tip #, Week, Slug, Topic, Status = Drafting, Canonical Folder, Feature / Ticket.

## 4. Hand to the founder (approval gate)
Present in chat: the title, body, slug, images with alt text, and any unverified items. Call PushNotification (load via ToolSearch if needed). STOP and wait. On his approval (explicit, in chat) set Status = Approved and continue; on changes, revise `tip.md`.

## 5. After approval: Admin Hub draft (Oscar)
Hand `oscar-the-operator` the exact title, slug, body, image file paths + alt text + captions from `tip.md` (copy images to the scratchpad folder first; the Chrome upload tool cannot read the G: drive). Oscar works in the founder's admin-signed-in Chrome (never a non-admin profile; confirm the browser with the founder if the extension reconnects or renumbers), creates a Tips & Tricks resource as a DRAFT only, never clicks Publish. Form facts: images attach only after the first Save draft; PNG/JPEG up to 2 MB and 4,000 px; each image needs alt text; the tip's post date defaults to the UTC date. Oscar checks for an existing row with the slug first (no duplicates) and reports back the draft. IF CHROME FAILS: do not block anything else. Set Status stays Approved, note "Admin Hub draft pending Oscar" in the Tips Log Notes and in chat, and retry when the founder is available. When the draft exists set Status = Resource drafted; when the founder says he published it, set Status = Resource published and fill Resource URL (https://survivorpulse.com/resources/help/tips/<slug>) and verify it resolves.

## 6. Downstream hand-offs (do not do their work)
- Wednesday broadcast task reads the Approved `tip.md` for its Tip of the Week (pasted verbatim, link to the resource URL tagged ?src=other once published). It records Emailed date in the Tips Log.
- Friday social task reads the same `tip.md` and images. It records Social Posted.
If the founder changes the tip after approval, update `tip.md` first, then tell him which downstream artifacts need the same change. The folder is the single source of truth; if he adds or changes images on the published resource, copy them back into the folder and update `tip.md`.