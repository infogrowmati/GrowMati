import { getInsights } from "@/lib/sanity-insights";
import { InsightsCarouselClient } from "@/components/InsightsCarouselClient";

export async function InsightsCarousel() {
  const insights = await getInsights();
  return <InsightsCarouselClient insights={insights} />;
}
