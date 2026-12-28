import Link from "next/link";
import PolicyPage from "../components/PolicyPage";

export const metadata = {
  title: "Termat dhe Kushtet e Përdorimit | Koloseum",
  description: "Lexoni termat dhe kushtet për përdorimin e faqes Koloseum, të drejtat e autorit, ripublikimin e artikujve dhe lidhjet e jashtme.",
  alternates: { canonical: "/termat-dhe-kushtet" },
};

export default function Terms() {
  return (
    <PolicyPage
      breadcrumb="Termat"
      eyebrow="Informacion ligjor"
      title="Termat dhe Kushtet"
      updated="Dhjetor 2026"
      sections={[
        {
          heading: "Pranimi i kushteve",
          content:
            "Duke përdorur faqen KOLOSEUM, ju pranoni këto kushte. Nëse nuk jeni dakord me to, ju lutemi mos e përdorni faqen.",
        },
        {
          heading: "Përdorimi i faqes",
          content:
            "Faqja mund të përdoret për informim personal dhe për qëllime të ligjshme. Nuk lejohet ndërhyrja në funksionimin ose sigurinë e saj.",
        },
        {
          heading: "Të drejtat e autorit",
          content:
            "Tekstet, logoja dhe materialet e krijuara nga KOLOSEUM mbrohen nga e drejta e autorit. Materialet e palëve të treta u përkasin pronarëve të tyre.",
        },
        {
          heading: "Citimi dhe ripublikimi",
          content:
            "Mund të citoni pjesë të shkurtra të artikujve tanë duke përmendur KOLOSEUM dhe duke vendosur lidhjen e artikullit origjinal. Për ripublikimin e plotë të një artikulli nevojitet leja jonë paraprake, përveç rasteve kur ligji e lejon.",
        },
        {
          heading: "Saktësia e informacionit",
          content: (
            <>
              Synojmë të publikojmë informacion të saktë, por nuk garantojmë që
              përmbajtja është gjithmonë e plotë ose e përditësuar. Artikujt kanë
              karakter informues dhe nuk zëvendësojnë këshillën profesionale
              ligjore, financiare ose mjekësore. Për gabimet, shihni{" "}
              <Link href="/politika-editoriale" className="underline underline-offset-4">
                Politikën editoriale
              </Link>
              .
            </>
          ),
        },
        {
          heading: "Lidhjet e jashtme",
          content:
            "Faqja mund të përmbajë lidhje drejt faqeve të tjera. Ne nuk i kontrollojmë ato dhe nuk mbajmë përgjegjësi për përmbajtjen ose praktikat e tyre.",
        },
        {
          heading: "Kufizimi i përgjegjësisë",
          content:
            "Për aq sa e lejon ligji, KOLOSEUM nuk mban përgjegjësi për dëme që vijnë nga përdorimi i faqes ose nga pamundësia për ta përdorur atë.",
        },
        {
          heading: "Privatësia",
          content: (
            <>
              Mënyra si trajtohen të dhënat personale shpjegohet te{" "}
              <Link href="/privatesia" className="underline underline-offset-4">
                Politika e privatësisë
              </Link>
              .
            </>
          ),
        },
        {
          heading: "Ndryshimet dhe kontakti",
          content: (
            <>
              Këto kushte mund të përditësohen herë pas here. Versioni i fundit
              publikohet në këtë faqe. Për pyetje, na shkruani në{" "}
              koloseumofficial@gmail.com.
            </>
          ),
        },
      ]}
    />
  );
}
