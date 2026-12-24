
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Lajme nga Kosova dhe zhvillimet më të fundit | Koloseum",
  description: "Lexoni lajmet nga Kosova, zhvillimet politike, ekonomike e sociale dhe ngjarjet kryesore me rëndësi për qytetarët dhe shqiptarët kudo.",
  alternates: { canonical: "/kosove" },
};

export default function KosovePage() {
  return (
    <CategoryPage
      title="Kosovë"
      description="Lajmet dhe zhvillimet kryesore nga Kosova, politika, institucionet, ekonomia dhe shoqëria."
      featuredArticle={{
        category: "KOSOVË",
        date: "22 Dhjetor 2026",
        title: "Zhvillimet kryesore dhe sfidat e Kosovës",
        description:
          "Një vështrim mbi zhvillimet politike, ekonomike dhe shoqërore në Kosovë.",
        image:
          "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "POLITIKË",
          date: "22 Dhjetor 2026",
          title: "Zhvillimet politike dhe vendimmarrja në Kosovë",
          description:
            "Ngjarjet dhe vendimet që ndikojnë në jetën politike dhe institucionale.",
          image:
            "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "EKONOMI",
          date: "22 Dhjetor 2026",
          title: "Ekonomia e Kosovës dhe mundësitë e zhvillimit",
          description:
            "Biznesi, investimet dhe zhvillimet ekonomike në vend.",
          image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "SHOQËRI",
          date: "21 Dhjetor 2026",
          title: "Shoqëria kosovare dhe ndryshimet e reja",
          description:
            "Zhvillimet sociale, arsimi dhe çështjet me interes publik.",
          image:
            "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Zhvillimet e fundit në Kosovë",
        "Politika dhe institucionet",
        "Ekonomia dhe biznesi",
        "Shoqëria dhe arsimi",
      ]}
      moreTitle="Më shumë nga Kosova"
      sidebarTitle="Ndiqni zhvillimet në Kosovë."
      sidebarDescription="Lajme dhe analiza mbi politikën, ekonominë dhe jetën shoqërore në Kosovë."
      categorySlug="kosove"
    />
  );
}
