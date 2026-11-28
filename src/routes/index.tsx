import { createFileRoute } from "@tanstack/react-router";
import { useGame } from "@/components/cq/game-provider";
import { StatusPanel } from "@/components/cq/app-shell";
import { MapView } from "@/components/cq/map-view";
import { SceneView } from "@/components/cq/scene-view";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CityQuest Tokyo — Travel Journal" },
      { name: "description", content: "Rehearse your Tokyo trip by voice: station, restaurant and market." },
      { property: "og:title", content: "CityQuest Tokyo — Travel Journal" },
      { property: "og:description", content: "Rehearse your Tokyo trip by voice: station, restaurant and market." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { state, loading, error } = useGame();
  if (!state) return <StatusPanel loading={loading} error={error} />;
  return state.scene === "map" ? <MapView stamps={state.stamps} /> : <SceneView key={state.scene} state={state} />;
}
