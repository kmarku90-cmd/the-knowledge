
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Aktualiteti në Shqipëri dhe lajmet e fundit | Koloseum",
  description: "Qëndroni të informuar për aktualitetin në Shqipëri, ngjarjet kryesore, zhvillimet sociale dhe çështjet që ndikojnë në jetën e përditshme.",
  alternates: { canonical: "/aktualitet" },
};

export default function AktualitetPage() {
  return (
    <CategoryPage
      title="Aktualitet"
      description="Ngjarjet kryesore të ditës, zhvillimet në shoqëri dhe çështjet që ndikojnë në jetën e qytetarëve."
      featuredArticle={{
        category: "AKTUALITET",
        date: "22 Dhjetor 2026",
        title: "Ngjarjet e ditës dhe zhvillimet që prekin qytetarët",
        description:
          "Një përmbledhje e çështjeve kryesore dhe ngjarjeve me interes publik në vend.",
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "SHOQËRI",
          date: "22 Dhjetor 2026",
          title: "Çështjet sociale në fokus të diskutimit publik",
          description:
            "Zhvillimet dhe problematikat që ndikojnë në komunitetet shqiptare.",
          image:
            "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "NGJARJE",
          date: "22 Dhjetor 2026",
          title: "Ngjarjet kryesore dhe zhvillimet në vend",
          description:
            "Informacion mbi zhvillimet e rëndësishme në qytete dhe komunitete.",
          image:
            "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "KOMUNITET",
          date: "21 Dhjetor 2026",
          title: "Nisma dhe histori që bëjnë ndryshimin",
          description:
            "Njerëz, iniciativa dhe projekte me ndikim në jetën e komunitetit.",
          image:
            "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Ngjarjet kryesore të ditës",
        "Zhvillimet në qytetet shqiptare",
        "Çështjet sociale dhe komuniteti",
        "Nisma dhe histori njerëzore",
      ]}
      moreTitle="Më shumë nga aktualiteti"
      sidebarTitle="Çfarë po ndodh rreth nesh?"
      sidebarDescription="Ngjarje, zhvillime dhe çështje me interes për publikun."
      categorySlug="aktualitet"
    />
  );
}
