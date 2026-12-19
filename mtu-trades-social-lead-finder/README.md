# MTU trades social lead finder

Adapted from [maverickmaltin/lead-finder](https://github.com/maverickmaltin/lead-finder) (MIT) for MTU Projects. Finds UK multi-trade / property maintenance owners who publicly say they have a problem MTU solves (few enquiries, missed calls, no website, admin overload), quotes them exactly, checks them against the ICP and the master sheet, and drafts messages in Monty's voice. Never sends anything.

Install on your own machine: copy this folder to `~/.claude/skills/mtu-trades-social-lead-finder/`, then run `/mtu-trades-social-lead-finder` in Claude's Code tab with Claude in Chrome (logged in to Facebook/Instagram).

Outputs: `lead-list.html`, `lead-list.csv`, and `sheet-rows.csv` (master-sheet columns).
