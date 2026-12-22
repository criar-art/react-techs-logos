import ReactTechsLogos from "./components/ReactTechsLogos";
import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import NucleusReact, { NucleusBox } from "nucleus-react-js";
import techs from "./components/ReactTechsLogos/techs";
import { filterTechs } from "./components/ReactTechsLogos/filter";
import { techCategories } from "./components/ReactTechsLogos/meta";
import type { TechCategory } from "./components/ReactTechsLogos/types";
import { configApp } from "./App.config";
import "./demo-controls.scss";
import "./App.scss";

type Option = "raw" | "hiddenLabel" | "mono" | "link";

const icon = (paths: string) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: paths }}
  />
);

const OPTIONS: { id: Option; label: string; icon: ReactNode }[] = [
  { id: "raw", label: "Raw", icon: icon("<path d=\"m8 8-5 4 5 4M16 8l5 4-5 4M13.5 5l-3 14\"/>") },
  { id: "hiddenLabel", label: "Hidden label", icon: icon("<path d=\"M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A9.8 9.8 0 0 1 12 5c5 0 9 4.5 10 7-.4 1-1.2 2.3-2.4 3.5M6.6 6.6C4.4 8 2.8 10.1 2 12c1 2.5 5 7 10 7 1.8 0 3.4-.5 4.8-1.3\"/>") },
  { id: "mono", label: "Mono", icon: icon("<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3a9 9 0 0 1 0 18z\" fill=\"currentColor\"/>") },
  { id: "link", label: "Link", icon: icon("<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>") },
];

const stored = (key: Option) => JSON.parse(localStorage.getItem(key) || "false") as boolean;

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<TechCategory | undefined>();
  const [options, setOptions] = useState<Record<Option, boolean>>(() => ({
    raw: stored("raw"),
    hiddenLabel: stored("hiddenLabel"),
    mono: stored("mono"),
    link: stored("link"),
  }));

  useEffect(() => {
    for (const [key, value] of Object.entries(options)) {
      localStorage.setItem(key, JSON.stringify(value));
    }
  }, [options]);

  const toggle = (id: Option) => setOptions((prev) => ({ ...prev, [id]: !prev[id] }));
  const results = filterTechs({ search, category });
  const countOf = (id: TechCategory) => techs.filter((tech) => tech.category === id).length;

  return (
    <NucleusReact config={configApp}>
      <NucleusBox title={`List of techs (${techs.length})`}>
        <div className="demo-catalog">
          <div className="demo-controls">
            <label className="search-field">
              {icon("<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>")}
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search logo name..."
                aria-label="Search logo name"
              />
            </label>

            <div className="categories" role="group" aria-label="Categories">
              <button
                type="button"
                aria-pressed={!category}
                onClick={() => setCategory(undefined)}
              >
                All <span>{techs.length}</span>
              </button>
              {techCategories.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  aria-pressed={category === item.id}
                  onClick={() => setCategory(item.id)}
                >
                  {item.label} <span>{countOf(item.id)}</span>
                </button>
              ))}
            </div>

            <div className="demo-results">
              <p className="results" aria-live="polite">
                Showing {results.length} of {techs.length} logos
              </p>
              <span className="demo-load-status" role="status">Loading logos…</span>
            </div>
          </div>

          <div className="demo-logo-toolbar" role="group" aria-label="Options">
            {OPTIONS.map((option) => (
              <button
                type="button"
                key={option.id}
                aria-pressed={options[option.id]}
                disabled={option.id === "hiddenLabel" && options.raw}
                onClick={() => toggle(option.id)}
              >
                {option.icon}
                <span>{option.label}</span>
              </button>
            ))}
          </div>

          <div className={`demo-logo-grid${options.raw ? " is-raw" : ""}`}>
            <ReactTechsLogos
              search={search}
              category={category}
              raw={options.raw}
              hiddenLabel={options.hiddenLabel}
              mono={options.mono}
              link={options.link}
            />
          </div>

          {!results.length && (
            <div className="not-found">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                width={100}
                height={100}
                viewBox="-20 0 190 190"
              >
                <path
                  fill="var(--vtl-background-svg)"
                  fillRule="evenodd"
                  d="m38.155 140.475 10.833-78.364 43.881 4.946 18.568 23.955-8.041 57.109-65.241-7.646Zm45.858-46.473 4.814-22.195-34.781-3.5-9.854 67.15 54.143 6.627 6.542-45.275-20.864-2.807Zm-24.242 29.593c-.377-.496-3.721-3.296-4.35-4.162 8.899-9.911 30.629-9.788 36.664 3.324-1.005.371-5.495 2.315-6.375 2.81-2.518-7.317-17.265-9.625-25.939-1.972Zm16.732-27.096-3.666 2.76-5.515-6.642-7.507 4.03-3.029-5.07 6.829-3.426-4.526-5.452 5.5-3.68 4.39 6.439 7.819-3.925 2.356 4.73-7.047 3.784 4.396 6.452Z"
                  clipRule="evenodd"
                />
              </svg>
              <p>No logos found matching your search.</p>
            </div>
          )}
        </div>
      </NucleusBox>
    </NucleusReact>
  );
}

export default App;
