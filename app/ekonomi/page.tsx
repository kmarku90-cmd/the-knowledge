
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Lajmet e fundit për ekonominë shqiptare | Koloseum",
  description: "Ndiqni lajmet për ekonominë shqiptare, biznesin, financat, tregun e punës dhe vendimet ekonomike që ndikojnë te qytetarët e sipërmarrjet.",
  alternates: { canonical: "/ekonomi" },
};

export default function EkonomiPage() {
  return (
    <CategoryPage
      title="Ekonomi"
      categorySlug="ekonomi"
      description="Lajmet, zhvillimet dhe analizat kryesore mbi ekonominë, financat dhe biznesin."
      featuredArticle={{
        category: "EKONOMI",
        date: "22 Dhjetor 2026",
        title: "Zhvillimet ekonomike dhe sfidat e tregut",
        description: "Një vështrim mbi ekonominë, tregjet dhe zhvillimet që ndikojnë në jetën e përditshme.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "BIZNES",
          date: "22 Dhjetor 2026",
          title: "Bizneset dhe mundësitë e reja të zhvillimit",
          description: "Trendet dhe mundësitë që po ndikojnë në sipërmarrjen moderne.",
          image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "FINANCA",
          date: "22 Dhjetor 2026",
          title: "Financat personale në një ekonomi në ndryshim",
          description: "Një vështrim mbi kursimet, planifikimin dhe vendimmarrjen financiare.",
          image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "TREGU",
          date: "21 Dhjetor 2026",
          title: "Tregu dhe tendencat e reja ekonomike",
          description: "Zhvillimet që po formësojnë tregjet dhe aktivitetin ekonomik.",
          image: "https://images.unsplash.com/photo-1485893086445-ed75865251e0?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Zhvillimet e fundit në ekonomi",
        "Biznesi dhe sipërmarrja",
        "Tregjet dhe investimet",
        "Financat dhe ekonomia familjare",
      ]}
      moreTitle="Më shumë nga ekonomia"
      sidebarTitle="Kuptoni më mirë zhvillimet ekonomike."
      sidebarDescription="Informacion dhe analiza mbi ekonominë, biznesin dhe financat."
    />
  );
}
