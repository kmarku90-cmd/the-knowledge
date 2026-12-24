
import CategoryPage from "../components/CategoryPage";

export const metadata = {
  title: "Lajme nga kultura, arti dhe aktivitetet | Koloseum",
  description: "Ndiqni lajmet nga kultura dhe arti, ekspozitat, librat, filmin, muzikën dhe aktivitetet që pasurojnë jetën kulturore në vend dhe më gjerë.",
  alternates: { canonical: "/kulture" },
};

export default function KulturePage() {
  return (
    <CategoryPage
      title="Kulturë"
      description="Lajme dhe zhvillime nga arti, muzika, kinemaja, letërsia dhe jeta kulturore."
      featuredArticle={{
        category: "KULTURË",
        date: "22 Dhjetor 2026",
        title: "Arti dhe kultura në një botë që ndryshon",
        description: "Një vështrim mbi krijimtarinë, trashëgiminë kulturore dhe zhvillimet artistike.",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1400&q=85",
      }}
      articles={[
        {
          category: "ART",
          date: "22 Dhjetor 2026",
          title: "Ekspozitat dhe artistët në qendër të vëmendjes",
          description: "Një vështrim mbi krijimtarinë dhe skenën e artit bashkëkohor.",
          image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "KINEMA",
          date: "22 Dhjetor 2026",
          title: "Kinemaja dhe historitë që na frymëzojnë",
          description: "Filmat, krijuesit dhe prirjet e reja në botën e kinemasë.",
          image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=85",
        },
        {
          category: "LETËRSI",
          date: "21 Dhjetor 2026",
          title: "Libri dhe rëndësia e leximit në shoqëri",
          description: "Një vështrim mbi letërsinë dhe ndikimin e saj në jetën kulturore.",
          image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85",
        },
      ]}
      latestArticles={[
        "Zhvillimet e fundit në art",
        "Filmat dhe kinemaja",
        "Letërsia dhe librat e rinj",
        "Muzika dhe skena artistike",
      ]}
      moreTitle="Më shumë nga kultura"
      sidebarTitle="Zbuloni historitë që pasurojnë kulturën."
      sidebarDescription="Art, letërsi, muzikë dhe ide që formësojnë jetën kulturore."
      categorySlug="kulture"
    />
  );
}
