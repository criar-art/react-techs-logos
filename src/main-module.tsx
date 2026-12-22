/* eslint-disable react-refresh/only-export-components -- library entry, never hot reloaded */
import ReactTechsLogos from "./components/ReactTechsLogos";

export { default as techs } from "./components/ReactTechsLogos/techs";
export { filterTechs, getTech } from "./components/ReactTechsLogos/filter";
export { techCategories } from "./components/ReactTechsLogos/meta";
export type {
  ReactTechsLogosProps,
  Tech,
  TechCategory,
  TechFilter,
  TechName,
  TechNameInput,
} from "./components/ReactTechsLogos/types";

export default ReactTechsLogos;
