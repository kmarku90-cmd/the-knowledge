
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Lajmet sportive, rezultatet dhe analizat e fundit | Koloseum",
  description: "Ndiqni lajmet sportive, rezultatet, garat, ekipet dhe sportistët shqiptarë e ndërkombëtarë, si dhe analizat për zhvillimet sportive.",
  alternates: { canonical: "/sport" },
};

export default function SportPage() {
  return (
    <CategoryPage
      title="Sport"
      description="Lajmet, rezultatet dhe zhvillimet më të fundit nga sporti shqiptar dhe ndërkombëtar."
      featuredArticle={{
        category: "SPORT",
        date: "22 Dhjetor 2026",
        title: "Bota e sportit dhe emocionet e garave ndërkombëtare",
        description:
          "Një vështrim mbi ngjarjet sportive, garat dhe zhvillimet që tërheqin vëmendjen e tifozëve.",
        image:
          "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "FUTBOLL",
          date: "22 Dhjetor 2026",
          title: "Futbolli shqiptar dhe sfidat e sezonit",
          description:
            "Ecuria e skuadrave shqiptare dhe zhvillimet kryesore të kampionatit.",
          image:
            "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "NDËRKOMBËTARE",
          date: "22 Dhjetor 2026",
          title: "Garat evropiane dhe ekipet që synojnë suksesin",
          description:
            "Një përmbledhje e zhvillimeve në kompeticionet kryesore evropiane.",
          image:
            "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "BASKETBOLL",
          date: "21 Dhjetor 2026",
          title: "Basketbolli dhe emocionet e kampionateve",
          description:
            "Lajmet dhe rezultatet nga parketet shqiptare dhe ndërkombëtare.",
          image:
            "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Zhvillimet e fundit në futboll",
        "Kampionati shqiptar",
        "Lajmet nga futbolli ndërkombëtar",
        "Basketboll dhe sporte të tjera",
      ]}
      moreTitle="Më shumë nga sporti"
      sidebarTitle="Sporti që bashkon tifozët."
      sidebarDescription="Ndiqni garat, rezultatet dhe historitë më interesante nga bota e sportit."
      categorySlug="sport"
    />
  );
}
