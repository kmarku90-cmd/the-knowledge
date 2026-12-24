
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Lajme për edukimin, arsimin dhe zhvillimin | Koloseum",
  description: "Ndiqni zhvillimet në edukim dhe arsim, shkollat, universitetet, politikat arsimore dhe mundësitë për të mësuar e zhvilluar aftësi të reja.",
  alternates: { canonical: "/edukim" },
};

export default function EdukimPage() {
  return (
    <CategoryPage
      title="Edukimi"
      categorySlug="edukim"
      description="Lajme dhe zhvillime nga bota e edukimit, shkollat, universitetet, mësimi dhe teknologjia në arsim."
      featuredArticle={{
        category: "EDUKIM",
        date: "22 Dhjetor 2026",
        title: "Edukimi dhe sfidat e të mësuarit në botën moderne",
        description:
          "Një vështrim mbi zhvillimin e arsimit, metodat e reja të mësimdhënies dhe mundësitë për brezat e ardhshëm.",
        image:
          "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "SHKOLLA",
          date: "22 Dhjetor 2026",
          title: "Shkollat dhe ndryshimet në sistemin arsimor",
          description:
            "Zhvillimet, programet mësimore dhe risitë në arsimin parauniversitar.",
          image:
            "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "UNIVERSITETE",
          date: "22 Dhjetor 2026",
          title: "Universitetet dhe mundësitë e reja për studentët",
          description:
            "Programet akademike, kërkimi shkencor dhe zhvillimet në jetën universitare.",
          image:
            "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "MËSIMI DIGJITAL",
          date: "21 Dhjetor 2026",
          title: "Teknologjia dhe transformimi i mënyrës së të mësuarit",
          description:
            "Platformat dixhitale dhe metodat inovative në edukimin modern.",
          image:
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Zhvillimet e fundit në edukim",
        "Shkollat dhe programet mësimore",
        "Universitetet dhe kërkimi akademik",
        "Mësimi dixhital dhe teknologjia",
      ]}
      moreTitle="Më shumë nga edukimi"
      sidebarTitle="Edukimi ndërton të ardhmen."
      sidebarDescription="Informacion dhe zhvillime nga shkollat, universitetet, metodat e të mësuarit dhe bota akademike."
    />
  );
}
