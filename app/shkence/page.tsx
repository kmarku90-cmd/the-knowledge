
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Zbulime shkencore dhe lajmet më të fundit | Koloseum",
  description: "Ndiqni zbulimet shkencore, kërkimet, studimet dhe risitë në fusha të ndryshme, me lajme që shpjegojnë ndikimin e tyre në shoqëri e shkencë.",
  alternates: { canonical: "/shkence" },
};

export default function ShkencePage() {
  return (
    <CategoryPage
      title="Shkencë"
      categorySlug="shkence"
      description="Zbulimet, kërkimet dhe zhvillimet shkencore që zgjerojnë njohuritë tona për botën."
      featuredArticle={{
        category: "SHKENCË",
        date: "22 Dhjetor 2026",
        title: "Zbulimet shkencore dhe misteret e universit",
        description: "Një vështrim mbi kërkimin shkencor dhe pyetjet që vazhdojnë të frymëzojnë njerëzimin.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "HAPËSIRË",
          date: "22 Dhjetor 2026",
          title: "Universi dhe zbulimet e reja astronomike",
          description: "Një udhëtim përmes kërkimeve dhe njohurive mbi hapësirën.",
          image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "KËRKIM SHKENCOR",
          date: "22 Dhjetor 2026",
          title: "Roli i kërkimit në përparimin shkencor",
          description: "Si ndihmojnë studimet dhe eksperimentet në zgjerimin e njohurive.",
          image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "NATYRË",
          date: "21 Dhjetor 2026",
          title: "Bota natyrore dhe sekretet e saj",
          description: "Një vështrim mbi natyrën, biodiversitetin dhe mjedisin.",
          image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Zbulimet e fundit shkencore",
        "Hapësira dhe astronomia",
        "Kërkimet dhe eksperimentet",
        "Natyra dhe mjedisi",
      ]}
      moreTitle="Më shumë nga shkenca"
      sidebarTitle="Eksploroni botën përmes shkencës."
      sidebarDescription="Zbulime, kërkime dhe njohuri nga fusha të ndryshme shkencore."
    />
  );
}
