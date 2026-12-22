import "./style.scss";
import { Suspense, lazy } from "react";
import type { CSSProperties, LazyExoticComponent, ReactNode } from "react";
import type { LogoComponent, ReactTechsLogosProps, Tech } from "./types";
import { filterTechs, getTech } from "./filter";

// One lazy component per logo, created once: after the first download the
// logo renders synchronously everywhere it is used.
const lazyLogos = new Map<string, LazyExoticComponent<LogoComponent>>();
const lazyLogo = (tech: Tech) => {
  let Logo = lazyLogos.get(tech.name);
  if (!Logo) {
    Logo = lazy(tech.load);
    lazyLogos.set(tech.name, Logo);
  }
  return Logo;
};

function TechIcon({ tech, mono }: { tech: Tech; mono?: boolean }) {
  const Logo = lazyLogo(tech);
  return (
    <Suspense
      fallback={<span className="tech-icon-placeholder" aria-hidden="true" />}
    >
      {/* eslint-disable-next-line react-hooks/static-components -- cached in lazyLogos, same component on every render */}
      <Logo
        role="img"
        aria-label={`${tech.name} logo`}
        className={mono ? "tech-icon mono" : "tech-icon"}
      />
    </Suspense>
  );
}

const icon = (tech: Tech, mono?: boolean) => (
  <TechIcon key={tech.name} tech={tech} mono={mono} />
);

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
