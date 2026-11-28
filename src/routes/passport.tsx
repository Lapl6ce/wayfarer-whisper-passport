import { createFileRoute } from "@tanstack/react-router";
import { useGame } from "@/components/cq/game-provider";
import { StatusPanel } from "@/components/cq/app-shell";
import { PassportView } from "@/components/cq/passport-view";

export const Route = createFileRoute("/passport")({
  head: () => ({
    meta: [
      { title: "Passport — CityQuest Tokyo" },
      { name: "description", content: "Your stamps, phrases and travel tips from Tokyo." },
      { property: "og:title", content: "Passport — CityQuest Tokyo" },
      { property: "og:description", content: "Your stamps, phrases and travel tips from Tokyo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Passport,
});

function Passport() {
  const { state, loading, error } = useGame();
  if (!state) return <StatusPanel loading={loading} error={error} />;
  return <PassportView state={state} />;
}
