
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Lajme nga rajoni dhe zhvillimet në Ballkan | Koloseum",
  description: "Ndiqni zhvillimet në Ballkan dhe vendet fqinje, lajmet politike, ekonomike e sociale dhe ngjarjet rajonale me ndikim në marrëdhënie.",
  alternates: { canonical: "/rajoni" },
};

export default function RajoniPage() {
  return (
    <CategoryPage
      title="Rajoni"
      description="Zhvillimet politike, ekonomike dhe shoqërore në Ballkanin Perëndimor dhe vendet fqinje."
      featuredArticle={{
        category: "RAJONI",
        date: "22 Dhjetor 2026",
        title: "Ballkani Perëndimor dhe zhvillimet rajonale",
        description:
          "Një vështrim mbi marrëdhëniet mes vendeve të rajonit dhe zhvillimet që ndikojnë në të ardhmen e tyre.",
        image:
          "https://images.unsplash.com/photo-1524666041070-9a87656c25bb?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "MAQEDONIA E VERIUT",
          date: "22 Dhjetor 2026",
          title: "Zhvillimet politike dhe ekonomike në Maqedoninë e Veriut",
          description:
            "Ngjarjet kryesore dhe zhvillimet institucionale në vend.",
          image:
            "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "MALI I ZI",
          date: "22 Dhjetor 2026",
          title: "Mali i Zi dhe perspektiva e integrimit evropian",
          description:
            "Zhvillimet politike dhe marrëdhëniet me Bashkimin Evropian.",
          image:
            "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "SERBI",
          date: "21 Dhjetor 2026",
          title: "Zhvillimet në Serbi dhe marrëdhëniet rajonale",
          description:
            "Politika, ekonomia dhe çështjet që ndikojnë në rajon.",
          image:
            "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Zhvillimet në Ballkanin Perëndimor",
        "Lajmet nga Maqedonia e Veriut",
        "Zhvillimet në Mal të Zi",
        "Serbia dhe marrëdhëniet rajonale",
      ]}
      moreTitle="Më shumë nga rajoni"
      sidebarTitle="Rajoni dhe zhvillimet që na bashkojnë."
      sidebarDescription="Lajme dhe analiza nga vendet e Ballkanit Perëndimor dhe më gjerë."
      categorySlug="rajoni"
    />
  );
}
