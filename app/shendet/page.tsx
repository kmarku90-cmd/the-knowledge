
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Lajme për shëndetin, mjekësinë dhe mirëqenien | Koloseum",
  description: "Lexoni lajme për shëndetin, mjekësinë, kërkimet dhe këshillat e ekspertëve, si dhe zhvillimet që lidhen me mirëqenien dhe kujdesin tuaj.",
  alternates: { canonical: "/shendet" },
};

export default function ShendetPage() {
  return (
    <CategoryPage
      title="Shëndet"
      description="Informacione, zbulime dhe zhvillime nga mjekësia, shëndeti publik dhe mirëqenia."
      featuredArticle={{
        category: "SHËNDET",
        date: "22 Dhjetor 2026",
        title: "Shëndeti dhe rëndësia e informimit të saktë",
        description:
          "Një vështrim mbi kujdesin shëndetësor, kërkimet mjekësore dhe mirëqenien e përditshme.",
        image:
          "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "MJEKËSI",
          date: "22 Dhjetor 2026",
          title: "Zhvillimet e reja në kërkimin mjekësor",
          description:
            "Studimet dhe risitë që po kontribuojnë në përparimin e mjekësisë.",
          image:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "MIRËQENIE",
          date: "22 Dhjetor 2026",
          title: "Rëndësia e zakoneve të shëndetshme në përditshmëri",
          description:
            "Informacione mbi gjumin, aktivitetin fizik dhe kujdesin ndaj shëndetit.",
          image:
            "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "SHËNDETI PUBLIK",
          date: "21 Dhjetor 2026",
          title: "Shërbimet shëndetësore dhe ndërgjegjësimi publik",
          description:
            "Çështjet dhe zhvillimet që lidhen me kujdesin shëndetësor në shoqëri.",
          image:
            "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Zhvillimet e fundit në mjekësi",
        "Shëndeti publik dhe ndërgjegjësimi",
        "Kërkimet dhe zbulimet shkencore",
        "Mirëqenia dhe jeta e përditshme",
      ]}
      moreTitle="Më shumë nga shëndeti"
      sidebarTitle="Informacion për një jetë më të shëndetshme."
      sidebarDescription="Lajme dhe informacione mbi mjekësinë, shëndetin publik dhe mirëqenien."
      categorySlug="shendet"
    />
  );
}
