import { ReactElement } from 'react'

export interface Tech {
  name: string;
  icon: ReactElement;
  url: string;
}

export interface ReactTechsLogosProps {
  /** Render a single logo by tech name */
  name?: string;
  /** Render only these techs */
  list?: string[];
  /** Render all techs except these */
  hiddenLogos?: string[];
  /** Render only the SVG icon(s), without wrapper/caption */
  raw?: boolean;
  /** Hide the caption (shown as tooltip) */
  hiddenLabel?: boolean;
  className?: string;
  /** Width of a single logo, e.g. "100px" */
  size?: string;
}
