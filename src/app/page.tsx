import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/home/hero";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { FeaturedProducts } from "@/components/home/featured-products";
import { CampaignBanner } from "@/components/home/campaign-banner";
import { CategoryGrid } from "@/components/home/category-grid";
import { EditorialSplit } from "@/components/home/editorial-split";
import { Services } from "@/components/home/services";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <FeaturedCollections />
        <FeaturedProducts />
        <CampaignBanner />
        <CategoryGrid />
        <EditorialSplit />
        <Services />
      </main>
      <SiteFooter />
    </>
  );
}
