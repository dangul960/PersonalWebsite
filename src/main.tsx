import { createRoot } from "react-dom/client";
import { useEffect, useState, useRef } from "react";
import { entries } from "./data";
import "./style.css";
function App() {
  const [id, set] = useState(location.hash.slice(1)),
    ref = useRef<HTMLDialogElement>(null);
  const p = entries.find((a) => a.id === id);
  useEffect(() => {
    window.onhashchange = () => set(location.hash.slice(1));
    import("./camera")
      .then((m) => m.start(document.querySelector("canvas")!))
      .catch(() => document.body.classList.add("fallback"));
  }, []);
  useEffect(() => {
    let d = ref.current!;
    if (p) {
      d.showModal();
      d.scrollTop = 0;
      d.querySelector("button")?.focus();
    } else d.close();
  }, [p]);
  function close() {
    location.hash = "";
  }
  const directory = (
    <section>
      {entries
        .filter(
          (a) => !["about", "resume", "contact", "projects"].includes(a.id),
        )
        .map((a) => (
          <a key={a.id} href={"#" + a.id}>
            {a.title} ↗
          </a>
        ))}
    </section>
  );
  return (
    <>
      <canvas aria-hidden="true" />
      <header>
        <a href="#" aria-label="Daniel Guller home">
          <img src="./moon.svg" width="25" />
          Daniel Guller
        </a>
        <nav>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#resume">Résumé</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main hidden={!!p}>
        {entries.map((a) => (
          <a
            className="pin"
            key={a.id}
            id={a.id + "-pin"}
            aria-label={a.title}
            href={"#" + a.id}
          >
            <span>{a.title}</span>
          </a>
        ))}
      </main>
      <footer hidden={!!p}>
        ↔　Drag to explore　 ·　 Select a glowing dot
      </footer>
      <article>
        <h1>Evening Café</h1>
        {directory}
      </article>
      <dialog
        ref={ref}
        aria-labelledby="title"
        onCancel={close}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
      >
        {p && (
          <div key={p.id}>
            <button aria-label="Close" onClick={close}>
              ×
            </button>
            <small>{p.object}</small>
            <h1 id="title">{p.title}</h1>
            <p>{p.intro}</p>
            {id === "projects" ? directory : null}
            {p.media?.map((m) =>
              m.video ? (
                <video
                  key={m.src}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={m.alt}
                  src={m.src}
                />
              ) : (
                <a key={m.src} href={m.src}>
                  <img alt={m.alt} src={m.src} />
                </a>
              ),
            )}
            {p.detail && (
              <details>
                <summary>More details</summary>
                <p>{p.detail}</p>
              </details>
            )}
            <p>{p.stack?.join(" · ")}</p>
            <section>
              {Object.entries(p.links || {}).map(([k, url]) => (
                <a
                  key={k}
                  href={url}
                  target={
                    url.startsWith("http") || url.endsWith(".pdf")
                      ? "_blank"
                      : undefined
                  }
                  rel="noopener noreferrer"
                >
                  {k} ↗
                </a>
              ))}
            </section>
            {id !== "projects" && <a href="#projects">Project directory →</a>}
          </div>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
