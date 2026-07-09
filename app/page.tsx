import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { FreeApps } from "@/components/FreeApps";
import { FeaturedProduct } from "@/components/FeaturedProduct";
import { WhyEduvate } from "@/components/WhyEduvate";
import { ClassroomWorkflow } from "@/components/ClassroomWorkflow";
import { ProductCollections } from "@/components/ProductCollections";
import { EmailSignup } from "@/components/EmailSignup";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustStrip />
      <FreeApps />
      <FeaturedProduct />
      <WhyEduvate />
      <ClassroomWorkflow />
      <ProductCollections />
      <EmailSignup />
      <Footer />
    </main>
  );
}
