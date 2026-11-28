import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { LANDMARKS } from "@/lib/landmarks";
import { LANDMARK_LESSONS } from "@/lib/landmark-lessons";
import { LandmarkLessonView } from "@/components/cq/landmark-lesson";
import { cityOf } from "@/lib/trip";

export const Route = createFileRoute("/landmark/$id")({
  loader: ({ params }) => {
    const landmark = LANDMARKS.find((l) => l.id === params.id);
    const lesson = landmark ? LANDMARK_LESSONS[landmark.id] : undefined;
    if (!landmark || !lesson) throw notFound();
    return { name: landmark.name, id: landmark.id };
  },
  head: ({ loaderData }) => {
    const landmark = LANDMARKS.find((l) => l.id === loaderData?.id);
    const cityName = landmark ? cityOf(landmark.city).name : "Travel Journal";
    const title = loaderData ? `${loaderData.name} lesson — CityQuest ${cityName}` : "Landmark lesson — CityQuest";
    const description = loaderData ? `Practise a real conversation at ${loaderData.name}.` : "Practise a landmark conversation.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Page,
  notFoundComponent: () => (
    <div className="paper p-8 text-center">
      <p className="font-display text-2xl font-bold">No lesson for this landmark</p>
      <Link to="/" className="mt-3 inline-block font-bold text-secondary underline">Back to map</Link>
    </div>
  ),
  errorComponent: () => <div className="paper p-8 text-center">This lesson didn't load.</div>,
});

function Page() {
  const { id } = Route.useLoaderData();
  const lesson = LANDMARK_LESSONS[id];
  if (!lesson) return null;
  return <LandmarkLessonView key={id} lesson={lesson} />;
}
