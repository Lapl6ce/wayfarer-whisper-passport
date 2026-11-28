<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## CityQuest frontend
- Frontend only displays backend GET {VITE_API_URL}/state; no game logic, AI or database (Lovable Cloud intentionally off). Why: team split into three workstreams.
- Never rename or add /state fields; types live in src/lib/cityquest.ts. Why: shared contract.
- Polling uses a setTimeout chain scheduled after each request settles (no overlap); state shared via GameProvider in __root. Why: spec.
- Without VITE_API_URL, src/lib/mock-state.ts drives the UI with mock-only controls. Why: preview without backend.
- Landmark collectibles are frontend-only, stored in browser localStorage (src/lib/landmarks.ts). Why: no backend field for them; shared /state contract must not change.
- Landmark conversation lessons are scripted, frontend-only (src/lib/landmark-lessons.ts, route /landmark/$id); the mic only advances steps, no grading. Why: backend scenes are fixed to station/restaurant/market.
- /state v2: city comes from state.city when connected (useCity in game-provider), trip city only in mock mode; stamps/passport are keyed by {city, scene}. Why: backend owns the active city.
- Trip setup (city, trip length, days until departure, minutes/day) is a frontend-only gate in AppShell stored in localStorage (src/lib/trip.ts). Why: no /state field for it; contract must not change.
- City-specific map, landmarks and preview scripts live in src/lib/cities.ts keyed by trip city; curated landmark lessons live in src/lib/landmark-lessons.ts and src/lib/additional-landmark-lessons.ts with an explicit language used by speech and microphone input. Why: shared views must use the correct local language without changing /state.
- Scene people and illustrated setting labels are keyed by city and stop in src/lib/city-scene-art.ts; pass the selected city into Character. Why: shared illustrations must not default to Japanese content outside Tokyo.
- Render scene sign lettering with SignLabel's fixed SVG foreignObject areas and wrapped HTML text. Why: long local labels must stay inside their sign boards without clipping or compressed lettering.
