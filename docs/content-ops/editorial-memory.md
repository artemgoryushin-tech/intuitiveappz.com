# Editorial Memory

This file is the shared memory for automated content operations across the English and Brazilian Portuguese affiliate sites.

Keep entries short, dated, and useful for future automation runs.

## Active Automations

| Automation | Cadence | Purpose |
| --- | --- | --- |
| `affiliate-opportunity-scout` | Weekly, Monday 11:00 Moscow time | Discover and rank new content opportunities |
| `affiliate-orchestration-control-tower` | Weekly, Monday before scout | Preflight, weekly queue, branch/publish risk report |
| `english-affiliate-content-growth` | Weekly, Tuesday 10:00 Moscow time | Produce English content improvements |
| `affiliate-content-quality-monitor` | Weekly, Thursday 11:00 Moscow time | Score existing page quality and maintenance priorities |
| `brazil-affiliate-content-growth` | Weekly, Friday 10:00 Moscow time | Produce Brazilian Portuguese content improvements |
| `affiliate-release-steward` | After content-growth days | Verify branches, gates, and controlled autopublish readiness |
| `affiliate-content-strategy-audit` | Monthly, first Monday 11:00 Moscow time | Cross-site strategic audit |
| GitHub Actions cloud watchdog | Cloud schedule, independent of local machine | Detect missed/stuck cycles, run checks, and open attention issues |

## Current Editorial Rules

- Prefer primary sources over generic third-party blogs.
- Do not publish commission or availability claims without source support.
- Push reviewable branches, not direct `main` updates.
- Keep English and Brazilian Portuguese content separated by branch/site.
- Preserve conservative financial, trading, CFD, forex, crypto, and digital-options risk framing.
- If the cloud watchdog opens an issue, release steward treats the affected cycle as blocked or review-only until resolved.

## Completed Runs

- 2026-07-07: `english-affiliate-content-growth` chose `Practical Guide` mode on branch `codex/auto-en-content-2026-07-07`, deepening `/guias/broker-affiliate-brand-bidding` with a conservative brand-keyword workflow, Google Ads financial/trademark policy framing, Pepperstone-style traffic-source validation, metrics and internal links.
- 2026-06-30: `english-affiliate-content-growth` chose `Existing Content Refresh` mode on branch `codex/auto-en-content-2026-06-30`, refreshing the forex CPA cluster around FXTM, Axi and FxPro. Source basis: official FXTM commission materials, Axi affiliate page and FxPro partner FAQ; Axi stale USD 1,200/biweekly wording was corrected to current public USD 600/monthly wording.
- 2026-06-23: `english-affiliate-content-growth` chose `Practical Guide` mode on branch `codex/auto-en-content-2026-06-23`, deepening `/guias/how-to-negotiate-with-affiliate-manager` with traffic-proof, payable-event, compliance-rule and capped-test negotiation guidance. Source basis: FxPro affiliate FAQ, Kraken affiliate/support pages and Google Ads financial-products policy.
- 2026-06-16: `english-affiliate-content-growth` refreshed the English `crypto-fintech-affiliate-programs` collection on branch `codex/auto-en-content-2026-06-16`, tightening Coinbase, Kraken and TradingView claims against official sources.

## Active Branch State

| Branch | Site | State | Note |
| --- | --- | --- | --- |
| `main` | English | Tracks `intuitiveappz/main` | Publish target migrated on 2026-06-17 |
| `codex/auto-br-content-2026-06-12` | Brazil | Local ahead of remote-tracking branch | Needs release-steward verification before publish |
| `codex/content-ops-playbook-br` | Brazil | Docs branch pushed to `global21` | Review/merge needed for playbook on BR base |

## Publish History

- 2026-06-16: English task `codex/auto-en-content-2026-06-16` was promoted to the former `intuitiveappz/codex/english-version` target at `e7e5db7`. On 2026-06-17 this content was carried forward into `intuitiveappz/main` as the new publish target.

## Recovered Or Stuck Work

- 2026-06-15: `codex/auto-br-content-2026-06-12` has local commit `30d800a` for a Binance vs OKX Brazil guide, while `global21/codex/auto-br-content-2026-06-12` still points at `a3501c4` after fetch. See `docs/content-ops/recovery-2026-06-15.md`.
- 2026-06-15: detached worktree `~/.codex/worktrees/a8f4/DropDomain Landings 2` has uncommitted `data/site.ts` changes matching the Binance vs OKX candidate. Do not delete until verified.

## Priority Backlog

- Use the first strategy audit to identify stale `lastChecked` pages across both sites.
- Use the first opportunity scout to identify new partner programs with official affiliate pages.
- Use the first quality monitor to score internal-link depth for reviews, rankings, and guides.

## Rejected Or Postponed Opportunities

None recorded yet.

## Rejected Claims

None recorded yet.

## Source Concerns

- 2026-07-07: For broker affiliate brand bidding, never imply the source is allowed from ad-platform policy alone. Require official program terms, local financial-ad rules and written manager approval for exact keywords, ad copy, landing page and target GEO.
- 2026-06-23: For broker affiliate negotiation content, keep paid-traffic and brand-bidding wording conditional. Source rules differ by program and Google Ads treats financial services, CFDs, forex and crypto as restricted policy areas.
- 2026-06-16: Coinbase public help content does not publish a universal commission rate; keep payout language qualification-based unless the partner agreement is in hand.
- 2026-06-16: Kraken public affiliate messaging is product- and region-dependent; avoid universal availability claims and note futures-promotion approval limits.
- 2026-06-16: TradingView payout timing differs slightly between the marketing page and partner rules, so describe it conservatively as monthly with rule verification.

## Manual Review Notes

- Keep an eye on any claims about Brazil availability, licensing, accepted traffic sources, and payout terms.
- Treat clone-script content as brand-safe educational content only; avoid implying affiliation or copying protected assets.
