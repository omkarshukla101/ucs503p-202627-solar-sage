import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SolarSageApp } from "@/components/SolarSageApp";

export const metadata = {
  title: "Inspect — Solar Sage",
  description:
    "Drop a single panel photo or batch up to 24. Solar Sage runs multimodal grounding + synthesis live.",
};

export default function InspectPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <SolarSageApp />
      </main>
      <Footer />
    </>
  );
}
