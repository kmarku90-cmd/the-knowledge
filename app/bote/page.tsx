
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Lajmet e fundit nga bota dhe ngjarjet globale | Koloseum",
  description: "Informohuni për zhvillimet ndërkombëtare, politikën, ekonominë, diplomacinë dhe ngjarjet kryesore nga vende të ndryshme të botës çdo ditë.",
  alternates: { canonical: "/bote" },
};

export default function BotePage() {
  return (
    <CategoryPage
      title="Botë"
      description="Lajmet dhe zhvillimet kryesore nga Shqipëria dhe bota, me fokus te ngjarjet ndërkombëtare, politika dhe shoqëria."
      featuredArticle={{
        category: "BOTË",
        date: "22 Dhjetor 2026",
        title: "Zhvillimet ndërkombëtare që po formësojnë botën",
        description:
          "Një vështrim mbi ngjarjet, vendimet dhe zhvillimet që ndikojnë në marrëdhëniet ndërkombëtare.",
        image:
          "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "EUROPË",
          date: "22 Dhjetor 2026",
          title: "Evropa përballë sfidave dhe zhvillimeve të reja",
          description:
            "Ngjarjet dhe vendimet që po ndikojnë në zhvillimet politike dhe ekonomike evropiane.",
          image:
            "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "SHBA",
          date: "22 Dhjetor 2026",
          title: "Zhvillimet politike dhe ekonomike në Shtetet e Bashkuara",
          description:
            "Një përmbledhje e zhvillimeve kryesore në politikën dhe ekonominë amerikane.",
          image:
            "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "GJEOPOLITIKË",
          date: "21 Dhjetor 2026",
          title: "Marrëdhëniet ndërkombëtare në një botë në ndryshim",
          description:
            "Si po ndryshojnë marrëdhëniet mes shteteve dhe balancat ndërkombëtare.",
          image:
            "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Zhvillimet kryesore ndërkombëtare",
        "Lajmet nga Evropa",
        "Politika dhe zhvillimet në SHBA",
        "Marrëdhëniet dhe diplomacia ndërkombëtare",
      ]}
      moreTitle="Më shumë nga bota"
      sidebarTitle="Ndiqni zhvillimet që ndikojnë në botë."
      sidebarDescription="Lajme dhe analiza mbi ngjarjet ndërkombëtare, politikën dhe marrëdhëniet mes shteteve."
      categorySlug="bote"
    />
  );
}
