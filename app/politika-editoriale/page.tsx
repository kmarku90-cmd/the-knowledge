import PolicyPage from "../components/PolicyPage";

export const metadata = {
  title: "Politika Editoriale dhe Korrigjimet | Koloseum",
  description: "Lexoni si Koloseum synon të verifikojë lajmet, të përdorë burimet, të dallojë opinionet nga faktet dhe të korrigjojë gabimet.",
  alternates: { canonical: "/politika-editoriale" },
};

export default function EditorialPolicy() {
  return (
    <PolicyPage
      breadcrumb="Politika editoriale"
      eyebrow="Si punojmë"
      title="Politika editoriale dhe korrigjimet"
      updated="Dhjetor 2026"
      sections={[
        {
          heading: "Saktësia dhe verifikimi",
          content:
            "Synojmë të verifikojmë informacionin para publikimit dhe të mbështetemi te burime të besueshme. Kur një informacion nuk është konfirmuar ende, synojmë ta bëjmë të qartë për lexuesin.",
        },
        {
          heading: "Burimet",
          content:
            "Synojmë të citojmë burimin kur përdorim informacion nga media, institucione ose agjenci të tjera. Kur një burim kërkon të mbetet anonim për arsye të justifikuara, synojmë ta mbrojmë identitetin e tij.",
        },
        {
          heading: "Lajmet dhe opinionet",
          content:
            "Synojmë të dallojmë raportimin faktik nga analizat, komentet dhe opinionet. Opinionet shprehin pikëpamjet e autorëve të tyre.",
        },
        {
          heading: "Drejtësia dhe privatësia",
          content:
            "Përpiqemi t’i paraqesim temat me drejtësi dhe kontekst. Tregojmë kujdes të veçantë kur raportojmë për të mitur, viktima dhe persona në situata të vështira.",
        },
        {
          heading: "Fotografitë",
          content:
            "Synojmë të përdorim fotografi që nuk e çorientojnë lexuesin. Nëse mendoni se një fotografi është përdorur pa të drejtë, na shkruani dhe do ta shqyrtojmë kërkesën tuaj.",
        },
        {
          heading: "Përmbajtja e sponsorizuar",
          content:
            "Përmbajtja e paguar ose e sponsorizuar duhet të shënohet qartë si e tillë, që të dallohet nga lajmet.",
        },
        {
          heading: "Korrigjimet",
          content: (
            <>
              Nëse vini re një gabim, na shkruani në{" "}
              koloseumofficial@gmail.com
              {" "}me lidhjen e artikullit dhe një shpjegim të shkurtër. Kur
              konstatojmë një gabim material, synojmë ta korrigjojmë sa më
              shpejt dhe ta shënojmë korrigjimin në artikull. Në të njëjtën
              adresë mund të dërgoni edhe kërkesa për përgjigje ose sqarim.
            </>
          ),
        },
      ]}
    />
  );
}
