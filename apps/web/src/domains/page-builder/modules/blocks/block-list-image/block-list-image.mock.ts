import type { BlockListImageData } from "./block-list-image.schema";

const full: BlockListImageData = {
  title: "Toetame Eesti ettevõtete kasvu",
  content1:
    "<p>EIS aitab ettevõtetel oma eesmärke ellu viia, pakkudes rahastusvõimalusi, eksperdinõu ning tuge innovatsiooniks ja ettevõtluse arendamiseks.</p>",
  content2:
    "<p>Toetame nii kohalike ettevõtete arengut kui ka laienemist välisturgudele, et tugevdada Eesti majanduse konkurentsivõimet ja innovatsioonivõimet.</p>",
  direction: "ltr",
  image: { src: "/api/assets/659f7154-41e5-4641-9e65-305e9157733c", width: null, height: null },
  items: [
    { title: "2+ mld", description: "Meie teenuste abil loodud lisandväärtust", icon: "Pictogram.Briefcase1" },
    { title: "800", description: "Klienti meie kogenud kliendihaldurite hoole all", icon: "Pictogram.People1" },
    { title: "147", description: "Riiki, kuhu meie kliendid ekspordivad", icon: "Pictogram.World1" },
  ],
};

const minimal: BlockListImageData = {
  title: "Toetame Eesti ettevõtete kasvu",
  content1: null,
  content2: null,
  direction: "rtl",
  image: null,
  items: [],
};

export const blockListImageMocks = { full, minimal };
