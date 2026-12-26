import resume from "./resume.png";
import { createRoot } from "react-dom/client";
import { useEffect, useState, useRef } from "react";
import { entries } from "./data";
import "./style.css";
import board from "./board.jpg";
import liftoff from "./liftoff.jpg";
import climb from "./climb.jpg";
import high from "./high.jpg";
import descent from "./descent.jpg";
import holding from "./holding.jpg";
import recovered from "./recovered.jpg";

import paired from "./paired.jpg";
const chess = [
  [paired, "Both connected chessboards showing the same move"],
  [board, "Sensor board, wiring and touchscreen beneath the blue and white pieces"],
];
const flight = [
  [liftoff, "Liftoff from Pad 4"],
  [climb, "Climbing above the field"],
  [high, "High above the pad, trailing smoke"],
  [descent, "Descent under the orange parachute"],
  [holding, "Holding the assembled rocket"],
  [recovered, "Beside the recovered rocket"],
];

// Browser scroll restoration can move the rail after React initializes the counter.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

function Gallery({photos, label}: {photos:string[][]; label:string}) {
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const el = rail.current!;
    const reset = () => {
      el.scrollTo({left: 0, behavior: "instant"});
      setIndex(0);
    };
    reset();
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);
  function move(delta: number) {
    const el = rail.current!;
    const slide = el.children[index + delta] as HTMLElement | undefined;
    if (slide) el.scrollTo({left: slide.offsetLeft});
  }
  return (
    <section className="flight" aria-label={label}
      onKeyDown={e => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      <div className={photos === chess ? "rail chess-rail" : "rail"} ref={rail} tabIndex={0} role="group" aria-label={label}
        onScroll={({currentTarget: el}) => {
          const step = (el.children[1] as HTMLElement).offsetLeft;
          if (step) setIndex(Math.max(0, Math.min(photos.length - 1, Math.round(el.scrollLeft / step))));
        }}>
        {photos.map(([src, alt]) => <img key={src} src={src} alt={alt} />)}
      </div>
      <div className="flight-controls">
        <button aria-label="Previous photo" disabled={!index} onClick={() => move(-1)}>←</button>
        <span aria-live="polite">{index + 1} / {photos.length}</span>
        <button aria-label="Next photo" disabled={index === photos.length - 1} onClick={() => move(1)}>→</button>
      </div>
    </section>
  );
}
function Tracker() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = frame.current!;
    const observer = new ResizeObserver(() => {
      root.style.setProperty("--fit", String(root.clientWidth / 390));
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);
  return <>
    <div className="try">Try it out · Tap a drink to log it</div>
    <div ref={frame} className="tracker">
      <iframe title="Interactive HalfLife caffeine tracker" src="https://dangul960.github.io/CaffeineTracker/" />
    </div>
  </>;
}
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
      d.querySelector<HTMLElement>(".panel-content")?.focus({ preventScroll: true });
    } else d.close();
  }, [p]);
  function close() {
    location.hash = "";
  }
  const directory = (
    <section>
      {entries
        .filter((a) => !["resume", "contact", "projects"].includes(a.id))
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
          <img src="./moon.svg?v=2" width="25" height="25" alt="" />
          Daniel Guller
        </a>
        <nav>
          <a href="#projects">Projects</a>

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
        <h1>Personal Portfolio</h1>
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
          <div key={p.id} className="panel-content" tabIndex={-1} style={{outline:"none"}}>
            <button aria-label="Close" onClick={close}>
              ×
            </button>
            {id !== "resume" && <small>{p.object}</small>}
            <h1 id="title">{id === "resume" ? p.object : p.title}</h1>
            {id === "chess" && <Gallery photos={chess} label="Remote chessboards" />}
            {id === "halflife" && <Tracker />}
            {id !== "resume" && <p>{p.intro}</p>}
            {id === "rocket" && <Gallery photos={flight} label="Rocket flight" />}
            {id === "resume" && p.profile && (
              <section className="cv">
                <div>
                  <h3>Current role</h3>
                  <p className="cv-primary">{p.profile.role}</p>
                  <p className="cv-secondary">{p.profile.employer}</p>
                </div>
                <div>
                  <h3>Education</h3>
                  <p className="cv-primary">{p.profile.university}</p>
                  <dl>
                    <dt>Major</dt><dd>{p.profile.major}</dd>
                    <dt>Minor</dt><dd>{p.profile.minor}
                      <span className="cv-secondary">Focus on {p.profile.focus.toLowerCase()}</span>
                    </dd>
                  </dl>
                </div>
                <h3>Résumé</h3>
                <a
                  href="./Daniel-Guller-Resume.pdf"
                  target="_blank"
                  rel="noopener"
                >
                  Open résumé PDF ↗
                </a>
                <a
                  href="./Daniel-Guller-Resume.pdf"
                  target="_blank"
                  rel="noopener"
                >
                  <img
                    src={resume}
                    alt="Daniel Guller’s one-page résumé. Open the full PDF in a new tab."
                  />
                </a>
              </section>
            )}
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
            {p.youtube && (
              <figure>
                <iframe
                  className={
                    ["rocket", "finance"].includes(id) ? "portrait" : ""
                  }
                  title={p.title + " demo"}
                  src={
                    "https://www.youtube-nocookie.com/embed/" +
                    p.youtube +
                    "?playsinline=1&rel=0"
                  }
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <figcaption>
                  <a
                    href={"https://youtu.be/" + p.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Watch on YouTube ↗
                  </a>
                </figcaption>
              </figure>
            )}
            {p.detail && <p>{p.detail}</p>}
            {id !== "resume" && p.story?.map(([title, body]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{body}</p>
              </section>
            ))}
            {p.stack && <p className="stack">{p.stack.join(" · ")}</p>}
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
          </div>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
