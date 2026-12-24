export type LegacyArticle = {
  slug: string;
  category: string;
  categorySlug: string;
  title: string;
  date: string;
  publishedAt: string;
  read: string;
  description: string;
  cardImage?: string;
  sections: {heading: string; text: string}[];
};

export const testArticles: LegacyArticle[] = [
  {
    slug: "technology-changing-our-lives",
    category: "TEKNOLOGJI",
    categorySlug: "teknologji",
    title: "Si po ndryshon teknologjia mënyrën tonë të jetesës",
    date: "21 Dhjetor 2026",
    publishedAt: "2026-12-21T09:00:00Z",
    read: "5 min lexim",
    description:
      "Zbuloni risitë dhe zhvillimet dixhitale që po transformojnë jetën tonë të përditshme.",
    cardImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=90",
    sections: [
      {
        heading: "Teknologjia në jetën e përditshme",
        text: "Teknologjia është bërë një pjesë e pandashme e jetës moderne. Nga komunikimi dhe edukimi te kujdesi shëndetësor dhe argëtimi, mjetet dixhitale ndikojnë në mënyrën se si jetojmë, punojmë dhe lidhemi me të tjerët. Ato na ndihmojnë të kryejmë shumë procese më shpejt dhe të kemi akses në informacion në çdo moment.",
      },
      {
        heading: "Një botë plot inovacion",
        text: "Inteligjenca artificiale, automatizimi dhe pajisjet e ndërlidhura po krijojnë mundësi të reja. Këto zhvillime po transformojnë industri të ndryshme, duke ndryshuar mënyrën se si organizatat ofrojnë shërbime dhe zgjidhin probleme. Në të njëjtën kohë, ato ngrenë pyetje të rëndësishme mbi privatësinë, sigurinë dhe përdorimin e përgjegjshëm të teknologjisë.",
      },
      {
        heading: "Çfarë na pret në të ardhmen?",
        text: "Teknologjia do të vazhdojë të evoluojë dhe të ndikojë në pothuajse çdo aspekt të shoqërisë. Të kuptuarit e mundësive dhe sfidave që ajo sjell do të jetë gjithnjë e më i rëndësishëm. Të qëndruarit të informuar dhe të hapur ndaj njohurive të reja na ndihmon të përshtatemi me një botë që ndryshon vazhdimisht.",
      },
    ],
  },
  {
    slug: "importance-of-continuous-learning",
    category: "JETË DHE STIL",
    categorySlug: "edukim",
    title: "Rëndësia e të mësuarit gjatë gjithë jetës",
    date: "21 Dhjetor 2026",
    publishedAt: "2026-12-21T10:00:00Z",
    read: "4 min lexim",
    description:
      "Pse kureshtja, njohuritë dhe zhvillimi i vazhdueshëm janë thelbësorë në një botë që ndryshon.",
    cardImage:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85",
    sections: [
      {
        heading: "Të mësuarit nuk ka fund",
        text: "Të mësuarit nuk kufizohet vetëm në klasa apo në arsimin formal. Çdo përvojë mund të na japë mundësinë të zbulojmë diçka të re dhe të kuptojmë më mirë botën përreth nesh. Njohuritë zhvillohen gjatë gjithë jetës, përmes punës, leximit, komunikimit dhe përvojave të përditshme.",
      },
      {
        heading: "Vlera e kureshtjes",
        text: "Kureshtja na nxit të bëjmë pyetje, të eksplorojmë fusha të panjohura dhe të shqyrtojmë këndvështrime të ndryshme. Ajo na ndihmon të jemi më të hapur ndaj ideve të reja dhe të mos ndalemi te njohuritë që kemi fituar deri tani. Në një shoqëri që ndryshon me shpejtësi, kjo është një cilësi me shumë vlerë.",
      },
      {
        heading: "Si të krijojmë një zakon të të mësuarit?",
        text: "Leximi i rregullt, kërkimi i informacionit, praktikimi i aftësive të reja dhe shkëmbimi i ideve janë disa mënyra të thjeshta për ta bërë të mësuarit pjesë të përditshmërisë. Edhe pak kohë e kushtuar çdo ditë një teme të re mund të zgjerojë njohuritë dhe të krijojë mundësi të reja në të ardhmen.",
      },
    ],
  },
  {
    slug: "understanding-the-digital-economy",
    category: "EKONOMI",
    categorySlug: "ekonomi",
    title: "Ekonomia dixhitale dhe e ardhmja e biznesit",
    date: "21 Dhjetor 2026",
    publishedAt: "2026-12-21T11:00:00Z",
    read: "6 min lexim",
    description:
      "Njihuni me mundësitë, sfidat dhe zhvillimet që po transformojnë ekonominë dhe biznesin modern.",
    cardImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
    sections: [
      {
        heading: "Çfarë është ekonomia dixhitale?",
        text: "Ekonomia dixhitale përfshin aktivitetet ekonomike që mbështeten te teknologjitë dixhitale, platformat online, të dhënat dhe shërbimet e ndërlidhura. Ajo përfshin tregtinë elektronike, pagesat dixhitale, shërbimet online dhe shumë modele të reja biznesi që janë zhvilluar falë internetit.",
      },
      {
        heading: "Mundësi të reja për bizneset",
        text: "Platformat dixhitale u japin bizneseve mundësinë të arrijnë klientë në tregje të ndryshme, të ofrojnë shërbime të reja dhe të zhvillojnë modele më fleksibël të funksionimit. Një biznes nuk është më i kufizuar vetëm nga vendndodhja fizike. Përmes teknologjisë, edhe ndërmarrjet e vogla mund të krijojnë prezencë online dhe të konkurrojnë në tregje më të gjera.",
      },
      {
        heading: "E ardhmja e biznesit",
        text: "Transformimi dixhital po ndryshon mënyrën se si organizatat planifikojnë, komunikojnë me klientët dhe menaxhojnë aktivitetin e tyre. Aftësia për t'u përshtatur, inovacioni dhe njohuritë dixhitale po bëhen gjithnjë e më të rëndësishme. Bizneset që kuptojnë këto ndryshime do të jenë më të përgatitura për sfidat dhe mundësitë e së ardhmes.",
      },
    ],
  },
  {
    slug: "ideas-shaping-tomorrow",
    category: "SHKENCË",
    categorySlug: "shkence",
    title: "Idetë që po formësojnë të ardhmen",
    date: "21 Dhjetor 2026",
    publishedAt: "2026-12-21T12:00:00Z",
    read: "7 min lexim",
    description:
      "Një vështrim mbi zbulimet shkencore dhe idetë e reja që mund të ndikojnë në të ardhmen tonë.",
    cardImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85",
    sections: [
      {
        heading: "Fuqia e zbulimeve shkencore",
        text: "Kërkimi shkencor zgjeron njohuritë tona mbi botën natyrore dhe na ndihmon të zhvillojmë zgjidhje për sfida komplekse. Përmes vëzhgimit, eksperimenteve dhe analizës së të dhënave, shkencëtarët përpiqen të kuptojnë më mirë fenomenet që ndikojnë në jetën tonë.",
      },
      {
        heading: "Inovacioni dhe kërkimi",
        text: "Zhvillimet në energji, mjekësi, informatikë dhe shkencat mjedisore po hapin mundësi të reja. Hulumtimet në energjinë e rinovueshme synojnë të përmirësojnë mënyrën se si prodhojmë energji, ndërsa përparimet në mjekësi dhe teknologji po krijojnë mjete të reja për të kuptuar dhe trajtuar sfidat e shëndetit. Këto fusha tregojnë se sa e rëndësishme është lidhja mes kërkimit dhe inovacionit.",
      },
      {
        heading: "Të mendojmë për të nesërmen",
        text: "Shkenca përparon përmes kureshtjes, provave dhe bashkëpunimit. Çdo zbulim i ri ndërtohet mbi njohuritë e mëparshme dhe mund të hapë rrugën për pyetje të tjera. Të kuptuarit e zhvillimeve shkencore na ndihmon të marrim vendime më të informuara dhe të mendojmë me më shumë përgjegjësi për të ardhmen.",
      },
    ],
  },
];
