import React from "react";
import { buildStructuredData } from "@/data/seo";
import { HomeClient } from "@/components/HomeClient";
import { HeroSection } from "@/components/HeroSection";
import { StorySection } from "@/components/StorySection";
import { SpacesSection } from "@/components/SpacesSection";

export default function HomePage() {
  const structuredData = buildStructuredData();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HomeClient
        hero={<HeroSection />}
        story={<StorySection />}
        spaces={<SpacesSection />}
      />
    </>
  );
}
