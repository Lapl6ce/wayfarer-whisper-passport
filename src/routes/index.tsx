import { createFileRoute } from "@tanstack/react-router";
import { useGame } from "@/components/cq/game-provider";
import { StatusPanel } from "@/components/cq/app-shell";
import { MapView } from "@/components/cq/map-view";
import { SceneView } from "@/components/cq/scene-view";
import { SCENE_INFO, isSceneName } from "@/lib/cityquest";
import { markVisited } from "@/lib/landmarks";
import { useEffect } from "react";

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
  const { state, loading, error, picked, openScene } = useGame();
  const scene = state?.scene;
  useEffect(() => {
    if (scene && isSceneName(scene)) markVisited(scene);
  }, [scene]);
  if (!state) return <StatusPanel loading={loading} error={error} />;
  const back = (
    <button onClick={() => openScene(null)} className="mb-3 font-bold text-secondary hover:underline">
      ← Back to map
    </button>
  );
  // Live mode: a clicked pin waits until the game server opens that stop.
  if (picked && picked !== state.scene) {
    return (
      <div>
        {back}
        <div className="paper p-8 text-center">
          <p className="font-display text-2xl font-bold">Heading to {SCENE_INFO[picked].title} {SCENE_INFO[picked].emoji}</p>
          <p className="mt-2 text-muted-foreground">Say “take me to the {picked}” to start this stop.</p>
        </div>
      </div>
    );
  }
  if (state.scene === "map") return <MapView stamps={state.stamps} />;
  return (
    <div>
      {back}
      <SceneView key={state.scene} state={state} />
    </div>
  );
}
