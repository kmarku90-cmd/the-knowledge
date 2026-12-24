
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Histori, ngjarje dhe figura që lanë gjurmë | Koloseum",
  description: "Zbuloni histori nga e kaluara, ngjarje historike, personazhe dhe dëshmi që ndihmojnë të kuptojmë më mirë Shqipërinë dhe botën ku jetojmë.",
  alternates: { canonical: "/histori" },
};

export default function HistoriPage() {
  return (
    <CategoryPage
      title="Histori"
      description="Ngjarje historike, figura të rëndësishme, qytetërime dhe histori që kanë formësuar Shqipërinë dhe botën."
      featuredArticle={{
        category: "HISTORI",
        date: "22 Dhjetor 2026",
        title: "Historia që vazhdon të formësojë të tashmen",
        description:
          "Një udhëtim nëpër ngjarjet dhe momentet historike që kanë ndikuar në shoqërinë tonë.",
        image:
          "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "HISTORI SHQIPTARE",
          date: "22 Dhjetor 2026",
          title: "Momente dhe figura të rëndësishme të historisë shqiptare",
          description:
            "Ngjarje dhe personalitete që kanë lënë gjurmë në historinë dhe identitetin shqiptar.",
          image:
            "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "QYTETËRIME",
          date: "22 Dhjetor 2026",
          title: "Qytetërimet e lashta dhe trashëgimia e tyre",
          description:
            "Një vështrim mbi qytetërimet që kanë ndikuar në zhvillimin e botës.",
          image:
            "https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "HISTORI BOTËRORE",
          date: "21 Dhjetor 2026",
          title: "Ngjarjet që ndryshuan rrjedhën e historisë botërore",
          description:
            "Momente vendimtare që kanë formësuar shoqëritë dhe marrëdhëniet ndërkombëtare.",
          image:
            "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Figura të shquara të historisë shqiptare",
        "Ngjarje historike dhe data të rëndësishme",
        "Qytetërimet e lashta",
        "Historia e Evropës dhe botës",
      ]}
      moreTitle="Më shumë nga historia"
      sidebarTitle="Zbuloni historitë e së kaluarës."
      sidebarDescription="Fakte, dokumente dhe rrëfime historike nga Shqipëria dhe bota."
      categorySlug="histori"
    />
  );
}
