
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Lajmet e fundit nga teknologjia dhe inovacioni | Koloseum",
  description: "Zbuloni lajmet nga teknologjia, inteligjenca artificiale, inovacioni, pajisjet dhe risitë digjitale që po ndryshojnë jetën dhe punën tonë.",
  alternates: { canonical: "/teknologji" },
};

export default function TeknologjiPage() {
  return (
    <CategoryPage
      title="Teknologji"
      categorySlug="teknologji"
      description="Lajmet, risitë dhe zhvillimet më të fundit nga teknologjia dhe bota dixhitale."
      featuredArticle={{
        category: "TEKNOLOGJI",
        date: "22 Dhjetor 2026",
        title: "Teknologjia dhe ndryshimet që po formësojnë të ardhmen",
        description: "Një vështrim mbi inovacionin, inteligjencën artificiale dhe zhvillimet dixhitale.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "INTELIGJENCË ARTIFICIALE",
          date: "22 Dhjetor 2026",
          title: "Inteligjenca artificiale dhe mundësitë e reja",
          description: "Si po ndryshon inteligjenca artificiale mënyrën e punës dhe komunikimit.",
          image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "INOVACION",
          date: "22 Dhjetor 2026",
          title: "Risitë teknologjike që po ndryshojnë industrinë",
          description: "Zhvillimet dhe idetë e reja në industrinë e teknologjisë.",
          image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "DIGJITALE",
          date: "21 Dhjetor 2026",
          title: "Jeta në një botë gjithnjë e më dixhitale",
          description: "Ndikimi i teknologjisë në jetën dhe aktivitetet tona të përditshme.",
          image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Zhvillimet e fundit teknologjike",
        "Inteligjenca artificiale",
        "Inovacionet dhe startup-et",
        "Siguria dhe bota dixhitale",
      ]}
      moreTitle="Më shumë nga teknologjia"
      sidebarTitle="Zbuloni teknologjitë që po ndryshojnë botën."
      sidebarDescription="Informacion dhe analiza mbi inovacionin dhe zhvillimet dixhitale."
    />
  );
}
