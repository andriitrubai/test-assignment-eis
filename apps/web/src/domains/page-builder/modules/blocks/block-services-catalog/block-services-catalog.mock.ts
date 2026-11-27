import type { BlockServicesCatalogData } from "./block-services-catalog.schema";

const title = "Leia endale sobiv teenus.";

const content = "<p>Otsi märksõna järgi või kasuta filtreid, et võrrelda ettevõtte arengut toetavaid võimalusi.</p>";

const full: BlockServicesCatalogData = {
  title,
  content,
  services: [
    {
      id: "3",
      title: "Digitaliseerimise teekaardi nõustamis- ja arendustegevuste toetus",
      description: "Toetus ettevõtete digitaliseerimise ja automatiseerimise tegevuste elluviimiseks.",
      href: "/digitaliseerimise-teekaardi-noustamis-ja-arendustegevuste-toetus",
      icon: "Icon.Leaf",
      status: "open",
      serviceType: "finding_financing",
      targetGroup: "sme",
      meta: [],
    },
    {
      id: "4",
      title: "Laenukäendus",
      description: "Laenukäendus ettevõtetele, kellel puuduvad piisavad tagatised või tegutsemisajalugu.",
      href: "/laenukaeendus",
      icon: "Icon.Ai",
      status: "closed",
      serviceType: "finding_financing",
      targetGroup: "large_company",
      meta: [],
    },
    {
      id: "5",
      title: "Tark tellija",
      description: "Praktiline tööriistakast IT-lahenduste teadlikuks ja efektiivseks tellimiseks.",
      href: "/tark-tellija",
      icon: "Icon.Accessibility",
      status: "coming_soon",
      serviceType: "skills_enhancement",
      targetGroup: "large_company",
      meta: [],
    },
  ],
};

const figma: BlockServicesCatalogData = {
  title,
  content,
  services: [
    {
      id: "1",
      title: "Laenukäendus",
      description: "Täiendav tagatis pangalaenu, liisingu või pangagarantii saamiseks.",
      href: "/laenukaeendus",
      icon: "Icon.Leaf",
      status: "open",
      serviceType: "finding_financing",
      targetGroup: "sme",
      meta: ["Käenduse summa kuni: 25 mln €", "Käenduse ulatus kuni: 80%"],
    },
    {
      id: "2",
      title: "Digitaliseerimise teekaardi nõustamis- ja arendustegevuste toetus",
      description: "Toetus digitaliseerimise teekaardis kavandatud nõustamis- ja arendustegevuste elluviimiseks.",
      href: "/digitaliseerimise-teekaardi-noustamis-ja-arendustegevuste-toetus",
      icon: "Icon.Leaf",
      status: "closed",
      serviceType: "finding_financing",
      targetGroup: "sme",
      meta: ["Suurim toetus: 35 000 €", "Omafinantseering: 30-50%"],
    },
    {
      id: "3",
      title: "Tark tellija",
      description: "Õppevideod ja praktilised materjalid IT-lahenduste teadlikuks tellimiseks ja juurutamiseks.",
      href: "/tark-tellija",
      icon: "Pictogram.Book1",
      status: "open",
      serviceType: "knowledge_development",
      targetGroup: "startup",
      meta: ["Õppevideod", "Praktilised materjalid"],
    },
    {
      id: "4",
      title: "Äriarendustoetus",
      description: "Toetus ettevõtte arengutegevuste ja kasvuvõimaluste elluviimiseks.",
      href: "/ariarendustoetus",
      icon: "Icon.Leaf",
      status: "closed",
      serviceType: "finding_financing",
      targetGroup: "sme",
      meta: ["Suurim toetus: 500 000 €", "Omafinantseering vähemalt: 50%"],
    },
    {
      id: "5",
      title: "Ettevõtte arenguprogramm",
      description:
        "Toetus ettevõtte strateegilise arenguplaani elluviimiseks ja rahvusvahelise konkurentsivõime suurendamiseks.",
      href: "/ettevotte-arenguprogramm",
      icon: "Icon.Leaf",
      status: "open",
      serviceType: "finding_financing",
      targetGroup: "large_company",
      meta: ["Suurim toetus: 500 000 €", "Omafinantseering: vähemalt 55%"],
    },
    {
      id: "6",
      title: "Digimentorlus turismi- ja loomesektorile",
      description:
        "Personaalne mentorlus aitab ettevõttel hinnata digitaliseerimise taset ja leida sobivaid digilahendusi.",
      href: "/digimentorlus",
      icon: "Icon.Users",
      status: "closed",
      serviceType: "skills_enhancement",
      targetGroup: "sme",
      meta: ["Omafinantseering: 15-20%", "Kestus: kuni 5 kuud  (30-100 mentortundi)"],
    },
  ],
};

const empty: BlockServicesCatalogData = {
  title,
  content,
  services: [],
};

export const blockServicesCatalogMocks = { full, figma, empty };
