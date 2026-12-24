
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Lajme për turizmin dhe destinacionet turistike | Koloseum",
  description: "Zbuloni lajme për turizmin, destinacionet, udhëtimet, atraksionet dhe zhvillimet që formësojnë përvojat turistike në Shqipëri dhe më gjerë.",
  alternates: { canonical: "/turizem" },
};

export default function TurizemPage() {
  return (
    <CategoryPage
      title="Turizëm"
      description="Destinacionet, udhëtimet, zhvillimet turistike dhe potenciali i Shqipërisë dhe rajonit."
      featuredArticle={{
        category: "TURIZËM",
        date: "22 Dhjetor 2026",
        title: "Shqipëria dhe potenciali i saj turistik",
        description:
          "Një vështrim mbi destinacionet, trashëgiminë natyrore dhe mundësitë e zhvillimit të turizmit.",
        image:
          "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "DESTINACIONE",
          date: "22 Dhjetor 2026",
          title: "Bregdeti shqiptar dhe destinacionet më të vizituara",
          description:
            "Një vështrim mbi bukuritë natyrore dhe zhvillimin e turizmit bregdetar.",
          image:
            "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "TURIZËM MALOR",
          date: "22 Dhjetor 2026",
          title: "Malet shqiptare dhe mundësitë për turizëm gjatë gjithë vitit",
          description:
            "Peizazhet malore, fshatrat turistike dhe aktivitetet në natyrë.",
          image:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "TRASHËGIMI",
          date: "21 Dhjetor 2026",
          title: "Qytetet historike dhe pasuritë kulturore të Shqipërisë",
          description:
            "Trashëgimia, arkitektura dhe destinacionet me rëndësi kulturore.",
          image:
            "https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Destinacionet turistike në Shqipëri",
        "Turizmi bregdetar dhe malor",
        "Udhëtime dhe eksperienca të reja",
        "Trashëgimia kulturore dhe natyrore",
      ]}
      moreTitle="Më shumë nga turizmi"
      sidebarTitle="Zbuloni bukuritë e Shqipërisë dhe botës."
      sidebarDescription="Destinacione, udhëtime dhe histori nga bota e turizmit."
      categorySlug="turizem"
    />
  );
}
