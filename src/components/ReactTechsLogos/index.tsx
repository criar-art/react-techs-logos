import "./style.scss";
import { cloneElement } from "react";
import type { CSSProperties, ReactElement, ReactNode } from "react";
import type { ReactTechsLogosProps, Tech } from "./types";
import { filterTechs, getTech } from "./filter";

const icon = (tech: Tech, mono?: boolean) =>
  cloneElement(tech.icon as ReactElement<Record<string, unknown>>, {
    key: tech.name,
    role: "img",
    "aria-label": `${tech.name} logo`,
    className: mono ? "tech-icon mono" : "tech-icon",
  });

const withLink = (tech: Tech, link: boolean | undefined, children: ReactNode) =>
  link ? (
    <a
      className="tech-link"
      href={tech.url}
      target="_blank"
      rel="noopener noreferrer"
      key={tech.name}
    >
      {children}
    </a>
  ) : (
    children
  );

function ReactTechsLogos(props: ReactTechsLogosProps) {
  const single = props.name && !props.list ? getTech(props.name) : undefined;
  const listTechs = filterTechs(props);
  const style = props.size
    ? ({ "--vtl-size": props.size } as CSSProperties)
    : undefined;

  const figure = (tech: Tech, label?: string) => (
    <figure
      className={`tech-container ${tech.name.toLowerCase()}${
        props.mono ? " mono" : ""
      }${single && props.className ? ` ${props.className}` : ""}`}
      style={style}
      key={tech.name}
    >
      {icon(tech)}
      <figcaption className={props.hiddenLabel ? "tooltip" : ""}>
        {label || tech.name}
      </figcaption>
    </figure>
  );

  if (props.raw) {
    const items = single ? [single] : listTechs;
    return (
      <>
        {items.map((tech) =>
          withLink(tech, props.link, icon(tech, props.mono))
        )}
      </>
    );
  }

  if (single) return <>{withLink(single, props.link, figure(single, props.label))}</>;

  return (
    <section
      data-testid={
        props.list
          ? "techs-container-list"
          : props.hiddenLogos
          ? "techs-container-hiddenLogos"
          : "techs-container"
      }
      className={`techs ${props.className || ""}`}
    >
      {listTechs.map((tech) => withLink(tech, props.link, figure(tech)))}
    </section>
  );
}

export default ReactTechsLogos;
