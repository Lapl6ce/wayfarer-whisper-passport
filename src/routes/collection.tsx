import { createFileRoute } from "@tanstack/react-router";
import { CollectiblesView } from "@/components/cq/collectibles-view";

export const Route = createFileRoute("/collection")({
  head: () => ({
    meta: [
      { title: "Collectibles — CityQuest Tokyo" },
      { name: "description", content: "Collect Japan's landmarks as you explore Tokyo." },
      { property: "og:title", content: "Collectibles — CityQuest Tokyo" },
      { property: "og:description", content: "Collect Japan's landmarks as you explore Tokyo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectiblesView,
});
