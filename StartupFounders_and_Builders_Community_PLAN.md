# StartupFounders & Builders Community: Plan

Status: PLAN ONLY. Nothing has been built yet.
Last updated: 2026-11-03
Owners: Jay + co-founder (friend)

---

## 1. Vision

An invite-only, free community on Discord for **startup founders and builders** who want real connections, real learning, and faster growth through collaboration. Value per member is the prime goal, not member count.

**Who is in:**
- **Founders:** people who have started or are actively starting a company (idea, pre-revenue, or early revenue).
- **Builders:** people actively shipping products (developers, designers, indie hackers, product people, AI builders), including those building for a startup.

**Who is out:** pure "aspiring" members with no building activity, agencies selling services, growth-hack or spam accounts.

---

## 2. Membership and invite system

### 2.1 Invite rules (updated)
- **Phase 1 (launch to 50–80 members): each approved member gets 10 invites.**
- **Phase 2 (after 50–80 members): drop to 4–5 invites per member.** Applies to new members, and existing members are reduced to 4–5 remaining. The change is announced in advance.
- The goal of the high number now is faster referrals while the community is small.

### 2.2 How invites work
- An invite is a **vouch, not an automatic pass.** The referred person still submits the application form and is reviewed.
- Every member gets a unique **referral code** (for example `JAY-7K2P`) and a personal link: `yourdomain.com/join?ref=JAY-7K2P`.
- The form captures the referral code. A valid code gives **priority review** and a rubric bonus, nothing more.
- One invite is "spent" when the referred person is **approved** (not when they merely apply), so rejected applicants don't burn invites.
- The referrer is notified when their invitee joins ("Priya joined with your invite, 9 invites left").
- **Accountability:** if a referred member is removed for spam or abuse, the referrer is flagged, and repeat offenders lose invite rights.

### 2.3 Guardrails against dilution
- Seed members: 20–30 hand-picked by you two before public applications open.
- Track per referrer: invites sent, approved, rejected, and active at week 4. A referrer whose invitees keep getting rejected is rate-limited.
- Review rubric stays strict even for referred people.

---

## 3. Review rubric (score in Notion)

Score each 0–3, approve at 8 or more out of 12, or at any score with a strong referral from a trusted member.

| Criterion | What to look for |
|---|---|
| Identity | Work email on a company domain; free email only with strong LinkedIn or X proof |
| Profile match | LinkedIn or X matches name and company |
| Building activity | Product, repo, launches, or posts showing real work |
| Fit and intent | Clear answer to "what do you want from this community" and "what can you give" |

Outcomes: **Approved / Rejected / Waitlist.** The promise is a decision within 24 hours.

---

## 4. Architecture

| Layer | Choice | Notes |
|---|---|---|
| Landing page | Next.js on Vercel, custom domain | Single page: hero, who it's for, how it works, form |
| Form fields | Name, company/project, work email, LinkedIn or X link, "What are you building?", "What do you want from the community?", role (Founder / Builder), referral code (auto-filled from the link), newsletter opt-in checkbox | Honeypot plus Cloudflare Turnstile against bots |
| Backend | Next.js API route to Notion API | Validate, dedupe by email, write row, trigger email |
| Review and tracking | Notion (Applications DB + Members DB) | Schemas in section 5 |
| Email | Resend on your own domain (SPF, DKIM, DMARC) | Do not send from a Gmail address |
| Automation | n8n | Triggered when the Notion status changes |
| Community | Discord | Single-use invites (max_uses=1, expires in 72h) |
| Newsletter | Beehiiv free tier or Resend broadcasts | Unsubscribe and compliance built in |

---

## 5. Notion schemas

### 5.1 Applications DB
- Name (title)
- Email
- Company / Project
- Role (Founder / Builder)
- LinkedIn / X link
- What are you building
- What do you want / what can you give
- Referral code used
- Referred by (relation to Members DB)
- Rubric scores (4 number fields) and Total (formula)
- Status (New, In Review, Approved, Rejected, Waitlist)
- Reviewer (person)
- Submitted at, Decided at
- Newsletter opt-in (checkbox)
- Discord invite URL, Invite sent (checkbox)

### 5.2 Members DB
- Name, Email, Discord handle
- Role (Founder / Builder)
- Referral code (unique)
- Invites total, Invites used, Invites remaining (formula)
- Referred by (relation)
- Joined at
- Status (Active / Inactive / Removed)
- Strikes
- Week-4 active (checkbox)

---

## 6. Application flow

1. Visitor opens the landing page (optionally via a referral link) and submits the form.
2. API route validates input, blocks duplicates, creates the Applications row, and sends **Email 1** (request received, decision within 24 hours). The page shows a success message.
3. A reviewer scores the application in Notion (daily review slot, split between you two).
4. Status changes to **Approved**:
   - n8n creates a single-use Discord invite.
   - n8n creates the Members row with a unique referral code and 10 invites.
   - n8n updates the referrer's "Invites used".
   - **Email 2** goes out with the Discord invite and the member's referral link.
5. Status changes to **Rejected or Waitlist**: a short, respectful email goes out and no invite is created.
6. The member joins Discord, a bot assigns the "Verified" role (Founder or Builder), and they land in #start-here.
7. The nurture sequence runs.

---

## 7. Email sequence

| # | Trigger | Purpose |
|---|---|---|
| E1 | Instant on form submit | Request received, decision within 24 hours |
| E2 | On approval | Welcome, Discord invite, their referral link and 10 invites |
| E3 | Invite unused after 48h | Reminder (invite expires soon) |
| E4 | Day 2 after joining | How to introduce yourself, with a template, and where to post |
| E5 | Day 5 | First founder story plus the weekly rituals |
| E6 | Day 10 | "What's missing?" feedback ask and a nudge to use invites for people they respect |
| E7 | Rejected | Polite decline, no reasons required |
| E8 | Waitlist | You're on the list, we'll reach out when we have room |

All emails: plain, short, no tracking-heavy design, working unsubscribe link where applicable.

---

## 8. Discord structure (start small)

**Start here:** #welcome-rules, #introductions, #how-invites-work
**Core:** #wins, #ask-for-help, #offers-and-needs (intros, feedback, hiring, collabs), #feedback-swap, #builders-showcase
**Learning:** #founder-stories, #ai-news, #resources
**Rituals (these create the connections):**
- Weekly intro thread
- Weekly "ship it" demo thread
- Monthly AMA with a founder or builder
- Monthly 1:1 matching ("coffee roulette")

**Roles:** Founder, Builder, Verified, Mod, plus an optional "Vouched 3+" role for members whose invitees all stayed active.
**Rules:** no cold pitching or DM spam, a strike system, and mods are you two.

---

## 9. Content engine

- **Founder stories:** one per week at first. Case studies of unicorn founders from public sources (interviews, filings, podcasts). Paraphrase in your own words, cite sources, add a "what you can apply this week" box. Do not copy articles.
- **Builder spotlights:** a member shares what they shipped and what they learned (builds the community's own content).
- **Daily AI newsletter:** n8n collects AI news, Claude drafts a summary of about 5 items, and **a human reviews before sending.**
- **Consent:** newsletter opt-in is a separate, unchecked checkbox on the form. Unsubscribe in every email (CAN-SPAM, GDPR).

---

## 10. Sourcing members

- **Channels:** X, LinkedIn, Reddit, Dev.to.
- **Method:** lead with value (build-in-public posts, founder lessons, a short "why we're building an invite-only community" thread) and link to the landing page. No mass DMs and no scraping.
- **Reddit and Dev.to:** read each community's self-promotion rules first.
- **Referrals are the main engine in Phase 1.** Ask each seed member to use their invites on 3–5 people they'd genuinely recommend.

---

## 11. Timeline

| When | What |
|---|---|
| Days 1–2 | Name, domain, definitions (Founder / Builder), rubric, split of work |
| Days 3–5 | Discord setup, Notion databases, landing page and form |
| Days 6–8 | Resend domain setup, email templates, n8n flows (approval, invite, referral counter), end-to-end test |
| Days 9–10 | Seed 20–30 members, write the first 3 founder stories |
| Day 11 | Soft launch with seed members' referrals |
| Weeks 3–4 | Open public applications, grow toward 50–80 |
| At 50–80 members | Switch invites to 4–5 per member (announce 1 week ahead) |

---

## 12. Success metrics (review weekly)

- Application to approval rate (target: selective, roughly 30–50%)
- Approved to joined-Discord rate
- Week-4 active members
- Invites sent vs approved vs active (per referrer)
- Intros and collaborations reported in #wins
- Newsletter open rate and unsubscribes

---

## 13. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Empty server at launch | Seed 20–30 members and run weekly rituals from day one |
| 10 invites each dilutes quality | Referred people are still reviewed; track referrer quality; strike system |
| Spam or fake applications | Turnstile, honeypot, dedupe, rubric |
| Review bottleneck vs 24h promise | Daily review slot, alternating reviewers |
| Email lands in spam | Own domain with SPF/DKIM/DMARC, slow warm-up |
| Invite link leaks | Single-use, 72h expiry |
| Founder-story copyright | Paraphrase, cite, no copied passages |
| Invite change to 4–5 upsets members | Announce early; frame as "invites are now a scarce vouch" |

---

## 14. Decisions still needed

1. Community name and domain.
2. Exact stage definitions for "Founder" and "Builder" (any revenue or user threshold?).
3. Newsletter platform: Beehiiv (recommended) or Resend broadcasts.
4. Work split: tech build vs community and review ownership.
5. Do invites carry over (unused ones) when the cap drops to 4–5?

---

## 15. Next step

On approval of this plan, build in this order: Notion databases, landing page and form, Resend and email templates, n8n flows, Discord setup, seed outreach.
