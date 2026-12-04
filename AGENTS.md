<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Slyk architecture rules
- Private contact data (`profiles.direct_contact`) is never column-granted to clients; it is read only through security-definer RPCs gated on an accepted request. Why: keeps contacts out of every feed payload.
- Vectors live in `project_embeddings` / `profile_embeddings` with RLS and no client policies; clients get only similarity scores via RPCs. Why: embeddings are internal and costly to leak/regenerate.
- Embeddings are generated server-side (`refreshMyEmbeddings`), hash-gated so unchanged text never re-calls AI. Why: bounded AI cost.
- Spam flagging and pitch rate limits run in Postgres triggers, not app code. Why: cannot be bypassed by calling the API directly.
- Phase 4 credentials remain server-only and are encrypted through service-role-only pgcrypto RPCs. Why: routing settings must never expose credential handles or webhook secrets.
- Ecosystem jobs use Inngest signed handlers, bounded batches, database leases, durable completion markers, and persisted pause reasons. Why: concurrent schedules and retries must not duplicate work.
- Cofounder terms and checklists use participant-scoped data; invitation and Instant Apply eligibility is enforced by database RPCs. Why: browser controls are not an authorization boundary.
- Sample builders and listings are explicitly labelled and excluded from real invitations, matching digests, and automated synchronization. Why: fictional metrics must not be presented as verified evidence.
- Workspace access, bounty transitions, scout queueing and merger decisions are enforced by security-definer RPCs; workspace roles live only in `workspace_members`. Why: enterprise permissions cannot depend on browser state.
- Verifiable credentials are issued only by service-role RPCs from stored verified events and are immutable by trigger. Why: hashes must remain deterministic audit evidence.
- Scout runs are founder-triggered, leased, capped per run, and paused durably on failure; drafts require review and outreach stays off-platform. Why: bounded AI cost and no automated unsolicited contact.
- Venture mutations use participant-scoped database RPCs and append-only SHA-256 event snapshots; sample records cannot enter real settlement flows. Why: browser state must not authorize equity, access or financial claims.
- Sprint commitments begin unfunded, with verification and release reserved for trusted provider events. Why: a founder click is not proof of funds, CI success or payment.
