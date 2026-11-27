import type { BlockSplitContentData } from "./block-split-content.schema";

const full: BlockSplitContentData = {
  title: "Nõuded nõustamis- ja arendustegevusele",
  content: [
    "<ul>",
    "<li>On seotud digitaliseerimise teekaardil välja toodud kitsaskohtadega ning aitab neid lahendada või toetab teekaardis kirjeldatud arenguvõimaluste elluviimist.</li>",
    "<li>Hõlmab nõustamist digitaliseerimise, automatiseerimise ja küberturvalisuse teemadel.</li>",
    "<li>Arendustegevus on seotud teekaardis kavandatud digitaliseerimise, automatiseerimise ja küberturvalisuse lahendustega ning suunatud nende rakendamisele.</li>",
    "<li>Nii nõustamise kui ka arendustegevuse käik ja tulemused on dokumenteeritud kirjalikku taasesitamist võimaldavas vormis</li>",
    "</ul>",
  ].join(""),
};

const figma: BlockSplitContentData = { ...full };

const minimal: BlockSplitContentData = {
  title: "Nõuded nõustamis- ja arendustegevusele",
  content: null,
};

export const blockSplitContentMocks = { full, minimal, figma };
