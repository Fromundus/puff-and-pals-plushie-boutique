import { createFileRoute } from "@tanstack/react-router";
import { Storefront } from "@/components/storefront/storefront";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Puff & Pals — Kawaii Plushies & Cuddle Buddies" },
      {
        name: "description",
        content: "Meet your new cuddle buddies at Puff & Pals: soft, sweet plushies, teddy bears, bunnies, and little animal friends.",
      },
      { property: "og:title", content: "Puff & Pals — Kawaii Plushies & Cuddle Buddies" },
      {
        property: "og:description",
        content: "Discover the softest, sweetest plushies made to bring a little happiness to your everyday.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Storefront />;
}
