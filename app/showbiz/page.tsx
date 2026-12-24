
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Lajmet e fundit nga showbiz-i dhe personazhet | Koloseum",
  description: "Ndiqni lajmet nga showbiz-i, personazhet e njohur, artistët, muzikën, televizionin dhe zhvillimet më të fundit nga bota e argëtimit.",
  alternates: { canonical: "/showbiz" },
};

export default function ShowbizPage() {
  return (
    <CategoryPage
      title="Showbiz"
      description="Lajmet më të fundit nga bota e argëtimit, personazhet publikë, muzika, televizioni dhe kinemaja."
      featuredArticle={{
        category: "SHOWBIZ",
        date: "22 Dhjetor 2026",
        title: "Bota e argëtimit dhe personazhet në qendër të vëmendjes",
        description:
          "Zhvillimet, projektet dhe historitë që po tërheqin vëmendjen në botën e showbiz-it.",
        image:
          "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "MUZIKË",
          date: "22 Dhjetor 2026",
          title: "Muzika shqiptare dhe projektet e reja artistike",
          description:
            "Artistët, publikimet dhe zhvillimet e fundit në skenën muzikore.",
          image:
            "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "TELEVIZION",
          date: "22 Dhjetor 2026",
          title: "Programet televizive dhe emisionet që tërheqin publikun",
          description:
            "Çfarë po ndodh në ekranet televizive dhe projektet e reja mediatike.",
          image:
            "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "PERSONAZHE",
          date: "21 Dhjetor 2026",
          title: "Personazhet publikë dhe projektet e tyre të fundit",
          description:
            "Histori, intervista dhe zhvillime nga jeta profesionale e personazheve të njohur.",
          image:
            "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Lajmet e fundit nga showbiz-i shqiptar",
        "Muzika dhe artistët ndërkombëtarë",
        "Televizioni dhe projektet e reja",
        "Personazhet dhe intervistat",
      ]}
      moreTitle="Më shumë nga showbiz"
      sidebarTitle="Gjithçka nga bota e argëtimit."
      sidebarDescription="Muzikë, televizion, personazhe dhe histori nga skena shqiptare dhe ndërkombëtare."
      categorySlug="showbiz"
    />
  );
}
