import type { FC, SVGProps } from 'react';
import type { TechCategory, TechName } from './meta';

export type { TechCategory, TechName };
export { techCategories } from './meta';

/** Any string is accepted (names are case insensitive); known names are suggested. */
export type TechNameInput = TechName | (string & {});

export type LogoComponent = FC<SVGProps<SVGSVGElement>>;

export interface Tech {
  name: TechName;
  /** Downloads the logo (each logo is a separate file, fetched only when shown) */
  load: () => Promise<{ default: LogoComponent }>;
  url: string;
  category: TechCategory;
}

export interface TechFilter {
  /** Show only these techs */
  list?: TechNameInput[];
  /** Show all techs except these */
  hiddenLogos?: TechNameInput[];
  /** Show only the techs of these categories */
  category?: TechCategory | TechCategory[];
  /** Show only the techs whose name contains this text */
  search?: string;
}

export interface ReactTechsLogosProps extends TechFilter {
  /** Render a single logo by tech name */
  name?: TechNameInput;
  /** Custom caption for a single logo */
  label?: string;
  /** Render only the SVG icon(s), without wrapper/caption */
  raw?: boolean;
  /** Hide the caption (shown as tooltip) */
  hiddenLabel?: boolean;
  /** Defer logos in collections until they approach the viewport (default true). */
  lazy?: boolean;
  /** Link each logo to the tech's website (opens in a new tab) */
  link?: boolean;
  /** Show the logos in grayscale, in color on hover */
  mono?: boolean;
  className?: string;
  /** Size of each logo circle, e.g. "80px" (default "120px") */
  size?: string;
}

/** All logos, in the default order. */
export declare const techs: Tech[];
/** Find a tech by name (case insensitive). */
export declare function getTech(name: string): Tech | undefined;
/** Apply list / hiddenLogos / category / search, keeping the default order. */
export declare function filterTechs(filter?: TechFilter, items?: Tech[]): Tech[];

declare const ReactTechsLogos: FC<ReactTechsLogosProps>;
export default ReactTechsLogos;
