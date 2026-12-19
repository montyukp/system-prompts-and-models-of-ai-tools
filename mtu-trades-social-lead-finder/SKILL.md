---
name: mtu-trades-social-lead-finder
description: Find UK property maintenance / multi-trade business owners and directors on TikTok, YouTube, Instagram and Facebook who publicly say they struggle with the things MTU Projects fixes (not enough enquiries, missed calls, no or poor website, no Google reviews, admin and quoting overload, juggling subcontractors). Reads public posts and comments in the user's own browser, quotes them exactly with a link, checks them against the MTU ICP and the master lead sheet, and drafts a short message in Monty's voice. Never sends, posts, likes or follows anything. Use for "/mtu-trades-social-lead-finder", "find trades leads on social media", "who's asking for more work / a website / help with admin on Facebook or TikTok".
---

# MTU Trades Social Lead Finder

Adapted from the free `maverickmaltin/lead-finder` skill (MIT). It finds **UK multi-trade / property maintenance business owners who have publicly said they have a problem MTU Projects solves**, so Monty can reply to them personally. It complements `uk-trades-lead-finder` (which sources companies from Checkatrade): that one finds who to contact, this one finds who is **asking for help right now**.

Nothing is sent. Monty sends every message himself.

`SKILL_DIR` below means the folder this file is in. Don't stop between steps to ask permission; say what you're doing as you go ("Scrolling TikTok...").

## The business (do not re-research it each time)

- **MTU Projects**, Leeds-based, founder Monty Ukpabio. Sells small-business marketing, websites and AI automation. Site: mtuprojects.com. Contact: info@mtuprojects.com.
- **Buyer (ICP):** owner/director of a UK property maintenance or trades business running roughly 3-15 contractors (employees, part-timers, subcontractors), 15-30+ jobs a month, across **several service lines** (building, extensions/lofts, kitchens/bathrooms, roofing, plumbing, decorating, landscaping, driveways). Ltd preferred. A sole trader who clearly describes a team/subcontractors can qualify; a lone one-trade operator can't.
- **Problems we look for, in their words:** not enough (or inconsistent) enquiries, paying for leads that don't convert (Checkatrade/MyBuilder/Bark/Facebook ads), no website or an embarrassing one, not showing on Google / no reviews, missed calls and slow replies, quoting and follow-ups eating evenings, chasing invoices, scheduling jobs and subcontractors, "I'm a builder not a marketer", social media they can't keep up with.
- **Never invent** prices, offers, case studies or results. Only mention what MTU really does (marketing, websites, AI automation) and offer a chat. If Monty has given a specific offer in this conversation, use it.

## The rules that never bend

1. **Read only.** Never post, comment, reply, DM, like, follow, save, share or message anyone, even if asked. Never type into a comment or message box. If asked to send, say this skill only drafts; Monty sends.
2. **Public posts, normal pace.** Only public posts/comments. Skip private groups. One page at a time with a couple of seconds pause. Never type a password or get around a login wall or CAPTCHA; if a site needs login, ask Monty to log in himself in that browser, or skip it.
3. **Their words, exactly.** Every quote copied exactly from the person's own text, with a link. Never invent, merge or tidy a quote. Empty is fine.
4. **Real UK trades owners only.** Skip: homeowners/customers looking for a tradesperson, marketing agencies and lead-gen sellers ("DM me", "link in bio", "we get trades 10 leads"), software vendors, bots, MTU's own accounts, competitors, non-UK businesses, and anyone who seems under 18. Skip single-trade solo operators with no team language.
5. **Be careful with people.** These are individuals, often sole traders, so UK GDPR/PECR apply. Only record what's public and needed (name/handle, link, their words, trade and location). No emails or phone numbers scraped from anywhere other than the person's own public business page. Keep the message one-to-one, relevant and easy to decline.

## Step 1: Get a browser

Use Claude in Chrome (tools named like `claude-in-chrome`) or the desktop app's built-in browser; prefer Chrome (Monty is usually logged in to Instagram and Facebook there). If neither exists, say: "I need Claude in Chrome or the built-in browser to scroll social media. This cloud session doesn't have one, so run me from the desktop app's Code tab." Then stop. Open your own tab and close it at the end.

## Step 2: Load context, then pick the angles

- Ask once, only if not given: which **region** (default: Yorkshire, then North/Midlands) and which **problem angle** (default: run all). Don't ask anything else.
- Read the master sheet (Google Drive file ID `1QzVcLRcvkw1sPwR97GUymKUpsJLtQLz47jXdqR-YNqw`, "MTU Projects - UK Property Maintenance Leads (Master List)") so you can mark people whose company is already in it. Never write to it without Monty's yes (Step 5).
- Tell Monty your one-line plan: "Looking for UK multi-trade owners on TikTok/YouTube/Instagram/Facebook saying they can't get enough enquiries or are drowning in admin."

## Step 3: Scroll the four platforms

Read `references/browsing.md` first (search addresses, comment-reading scripts, and the **UK trades search phrases**). For each platform, in order: **Facebook, YouTube, TikTok, Instagram** (Facebook trades groups and YouTube/TikTok comments on "grow your building business" content are the richest).

1. Search 2-3 phrases from the phrase bank in `references/browsing.md`, adding a town/region when it helps.
2. Open the **3 most relevant** posts/videos per platform (plenty of comments, about running a trades business, not about DIY or homeowners).
3. Read the comments (scroll 2-3 times). Fit = a **trades business owner/director** describing their own problem.
4. Check each candidate's public profile or bio (one click, no following) for ICP signals: company name, "Ltd", team/subcontractor language, several services, UK location. Record what you see as `company`, `trade`, `location`, `team_signal`. If you can't tell, say so in `fit_note`; don't guess.

Stop after four platforms, about 12 posts total. Say how many people you have per platform as you go.

## Step 4: Write it down, with a message for each

Make `mtu-trades-leads/<region>-<YYYY-MM-DD>/` in the current folder. One entry per person (keep their strongest comment). Quotes go in three lists, copied exactly:

- `problem`: their biggest frustration.
- `wish`: what they want ("someone to sort my website", "a steady stream of jobs").
- `objection`: what stops them ("tried an agency, got burned", "no time", "can't afford").

Read `references/messages.md` and write a message for each person. Save `leads.json`:

```json
{
  "business": {"name": "MTU Projects", "website": "https://mtuprojects.com", "sells": "Marketing, websites and AI automation for UK trades businesses", "buyers": "Owners/directors of UK multi-trade property maintenance firms"},
  "region": "Yorkshire",
  "leads": [
    {
      "source": {"platform": "facebook", "kind": "comment", "author": "Name", "author_url": "https://www.facebook.com/...",
                 "url": "link to post/comment", "posted": "3w",
                 "text": "their full comment, copied exactly",
                 "on": {"author": "Group or creator", "text": "short title of the post"}},
      "problem": ["..."], "wish": ["..."], "objection": ["..."],
      "company": "Example Property Services Ltd", "trade": "Building, roofing, decorating", "location": "Leeds",
      "team_signal": "Mentions 'my lads' and two subbies", "icp_fit": "strong",
      "fit_note": "Ltd, three service lines, UK. Team size inferred.",
      "in_master_sheet": false,
      "why": "One line on why they fit",
      "message": "...", "send_how": "Reply to their comment, then DM if they respond"
    }
  ]
}
```

`platform` is `instagram`, `tiktok`, `facebook` or `youtube`. `icp_fit` is `strong`, `maybe` or `weak`. Drop `weak` people unless their problem quote is excellent, and say so. `in_master_sheet` is true if their company already appears in the master list (then the message should be written as a warm follow-up, not a cold intro, and Monty should check the sheet's Outreach Status first).

## Step 5: Build the list and hand it over

Run `python3 SKILL_DIR/scripts/build_list.py <folder>`. It checks every quote word for word, then writes `lead-list.html` (Open their post / Copy message / I sent it), `lead-list.csv`, and `sheet-rows.csv` (columns matching the master sheet, Outreach Status "Not contacted"). If a quote doesn't match, re-copy it exactly and rerun. Without Python, write `lead-list.md` as a table instead.

Then summarise in chat: people per platform; the 3-4 problems that came up most, in their words; two example people with a quote and the start of the message; how many are already in the master sheet; and "Nothing has been sent."

**Offer, don't do:** "Want me to append the strong ones to the master sheet?" Only on a yes, append rows to the master sheet (never reorder or delete), with Date Added today, Region Batch `Social - <region>`, Outreach Status `Not contacted`, Data Confidence `Low/Medium` and the post link in Notes. Dedupe against the sheet first.

If nobody fits, don't pad the list: say what you searched and suggest another angle or region. Reddit isn't included because it blocks Claude's tools.
