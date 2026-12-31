import resume from "./resume.png";
import illinois from "./illinois.png";
import northrop from "./northrop.png";
import palantir from "./palantir.png";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { type MouseEvent, useLayoutEffect, useEffect, useState, useRef } from "react";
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
  ["./chess-move.mp4", "A blue piece moves on one chessboard and the move is mirrored on the other"],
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

function ProjectPlayer({src,alt,active,poster,webm,caption,portrait=false}:{portrait?:boolean;src:string;alt:string;active:boolean;poster?:string;webm?:string;caption?:string}) {
  const clip = useRef<HTMLVideoElement>(null);
  const [playing,setPlaying] = useState(false);
  const [time,setTime] = useState(0);
  const [duration,setDuration] = useState(0);
  const stamp = (s:number) => Math.floor(s/60) + ':' + String(Math.floor(s%60)).padStart(2,'0');
  useEffect(() => {
    const video = clip.current!;
    if (!active) { video.pause(); video.currentTime = 0; return; }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.muted = true;
      void video.play().catch(() => setPlaying(false));
    }
  }, [active]);
  const toggle = () => {
    const v = clip.current!;
    if (v.paused) void v.play().catch(() => setPlaying(false));
    else v.pause();
  };
  const expand = () => {
    const v = clip.current as HTMLVideoElement & {webkitEnterFullscreen?:()=>void};
    if (v.webkitEnterFullscreen) return v.webkitEnterFullscreen();
    v.controls = true;
    document.addEventListener('fullscreenchange',function exit(){
      if (!document.fullscreenElement) { v.controls=false; document.removeEventListener('fullscreenchange',exit); }
    });
    void v.requestFullscreen().catch(()=>{v.controls=false;});
  };
  return <div hidden={!active} style={{margin:poster?'16px auto':undefined,width:portrait?'min(100%, max(150px, min(400px, calc((94dvh - 150px) * 0.462))))':poster?'100%':undefined,gridArea:'1/1',minHeight:0,minWidth:0,containerType:'inline-size',alignSelf:'center'}}>
    <video ref={clip} src={webm ? undefined : src} poster={poster} muted playsInline loop={!poster} preload="auto" aria-label={alt}
      onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onLoadedMetadata={e=>setDuration(e.currentTarget.duration)}
      onTimeUpdate={e=>setTime(e.currentTarget.currentTime)}
      style={{display:'block',width:'100%',objectFit:'contain',aspectRatio:portrait?'390 / 844':poster?'800 / 940':'2 / 1',
        maxHeight:poster&&!portrait?'52svh':undefined,background:poster?'#120d1b':undefined,borderRadius:poster?14:undefined}}>
      {webm && <><source src={src} type="video/mp4" /><source src={webm} type="video/webm" /></>}
    </video>
    <div role="group" aria-label="Video controls" onPointerDown={e=>e.stopPropagation()} onKeyDown={e=>e.stopPropagation()}
      style={{display:'flex',alignItems:'center',gap:'2cqw',padding:'0 1cqw',fontSize:'clamp(10px,3.3cqw,14px)',fontVariantNumeric:'tabular-nums',whiteSpace:'nowrap'}}>
      <button type="button" aria-label={playing?'Pause video':'Play video'} onClick={toggle} style={{margin:0,padding:0,width:'12cqw',height:'13cqw',maxHeight:46,flexShrink:0}}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d={playing?'M5 4h5v16H5zM14 4h5v16h-5z':'M6 3v18l15-9z'}/></svg>
      </button>
      <input type="range" aria-label="Seek video" min={0} max={duration || 1} step={0.01} value={time} aria-valuetext={stamp(time)}
        onChange={e=>{const s=e.currentTarget.valueAsNumber;clip.current!.currentTime=s;setTime(s)}}
        style={{minWidth:0,flex:1,width:0,margin:0,accentColor:'#efbf83',touchAction:'none',cursor:'pointer',height:32}} />
      <span>{stamp(time)} / {stamp(duration)}</span>
      <button type="button" aria-label="Full screen" onClick={expand} style={{margin:0,padding:0,width:'12cqw',height:'13cqw',maxHeight:46,flexShrink:0}}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15"/></svg>
      </button>
    </div>
    {caption && <div style={{fontSize:'clamp(11px,4cqw,16px)',lineHeight:1.4,padding:'1cqw 5cqw 3cqw',color:'#f5e2c6',textAlign:'left'}}>{caption}</div>}
  </div>;
}
function Gallery({photos, label}: {photos:string[][]; label:string}) {
  const [index, setIndex] = useState(0);
  const drag = useRef<{id:number; x:number; y:number} | null>(null);
  const lastWheel = useRef(-Infinity);
  function move(delta: number) {
    setIndex(i => Math.max(0, Math.min(photos.length - 1, i + delta)));
  }
  useEffect(() => {
    const reset = () => {
      drag.current = null;
      setIndex(0);
    };
    window.addEventListener("pagehide", reset);
    window.addEventListener("pageshow", reset);
    return () => {
      window.removeEventListener("pagehide", reset);
      window.removeEventListener("pageshow", reset);
    };
  }, []);
  return (
    <section className="flight" aria-label={label}
      onKeyDown={e => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      <div className={photos === chess ? "rail chess-rail" : "rail"} tabIndex={0} role="group" aria-label={label}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = {id:e.pointerId, x:e.clientX, y:e.clientY};
        }}
        onPointerUp={e => {
          const start = drag.current;
          if (start?.id !== e.pointerId) return;
          drag.current = null;
          const dx = start.x - e.clientX;
          if (Math.abs(dx) > Math.max(28, Math.abs(start.y - e.clientY))) move(Math.sign(dx));
        }}
        onPointerCancel={() => { drag.current = null; }}
        onWheel={e => {
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          const pause = e.timeStamp - lastWheel.current;
          lastWheel.current = e.timeStamp;
          if (pause > 170) move(Math.sign(e.deltaX));
        }}>
        {photos.map(([src, alt], i) => src.endsWith('.mp4') ? (
          <ProjectPlayer key={src} src={src} alt={alt} active={index === i} caption="The player on the left moves a blue piece. The board sends the move over Wi-Fi, and the player on the right mirrors it by hand." />
        ) : (
          <img key={src} src={src} alt={alt} draggable={false} aria-hidden={i !== index}
            style={{transform: `translateX(calc(${(i-index)*100}% + ${(i-index)*16}px))`}} />
        ))}
      </div>
      <div className="flight-controls" style={photos === chess ? {position:"relative"} : undefined}>
        <button aria-label={photos === chess ? "Previous slide" : "Previous photo"} disabled={!index} onClick={() => move(-1)}>←</button>
        <span aria-live="polite">{index + 1} / {photos.length}</span>
        <button aria-label={photos === chess ? "Next slide" : "Next photo"} disabled={index === photos.length - 1} onClick={() => move(1)}>→</button>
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
    <div className="try"><a href="#projects" style={{padding:'6px 0'}}>← Projects</a> · Tap + for a bedtime estimate</div>
    <div ref={frame} className="tracker">
      <iframe title="Interactive HalfLife caffeine tracker" src="https://dangul960.github.io/CaffeineTracker/" />
    </div>
  </>;
}
const projectOrder = ["finance", "chess", "loominary", "pokemon", "pairanoia", "halflife", "rocket"];
const projects = projectOrder.map(id => entries.find(item => item.id === id)).filter((item): item is typeof entries[number] => !!item);

function ExternalLink({ href, label, description }: { href: string; label: string; description: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      aria-label={description + ' (opens in a new tab)'}
      style={{display:'inline-flex', alignItems:'center', gap:5, minHeight:36, whiteSpace:'nowrap',
        font:'500 14px/1.3 system-ui, sans-serif', margin:0}}>
      {label}
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 2h5v5M14 2 7 9M6 3H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3" />
      </svg>
    </a>
  );
}

const resumePdf = './Daniel-Guller-Resume.pdf?v=20261228own';

// Put focus back without lighting anything up. Keyboard users keep their place,
// and the next Tab highlights as usual.
function focusQuietly(el: HTMLElement) {
  el.dataset.quiet = "";
  el.focus({ preventScroll: true });
  el.addEventListener("blur", function release() {
    // Switching browser tabs also fires blur, but leaves this element focused.
    if (document.activeElement === el) return;
    delete el.dataset.quiet;
    el.removeEventListener("blur", release);
  });
}

function ProjectNavigation({ index }: { index: number }) {
  return (
    <nav aria-label="Project navigation" style={{marginTop:24, borderTop:'1px solid #ffffff29', gap:16}}>
      {[-1, 1].map(step => {
        const item = projects[(index + step + projects.length) % projects.length];
        const previous = step < 0;
        return (
          <a key={step} href={'#' + item.id} rel={previous ? 'prev' : 'next'}
            style={{flex:1, padding:'14px 0', textAlign:previous ? 'left' : 'right', minWidth:0, overflowWrap:'anywhere'}}>
            <span style={{display:'block', color:'#efbf83', fontSize:13, marginBottom:5}}>
              {previous ? '← Previous' : 'Next →'}
            </span>
            {item.id === 'rocket' ? 'Sozin I' : item.title}
          </a>
        );
      })}
    </nav>
  );
}

// The URL is shared by the panel and the camera. Normalize before either reads it.
function readRoute() {
  const id = location.hash.slice(1);
  if (entries.some(item => item.id === id)) return id;
  if (location.href.includes('#')) history.replaceState(null, '', location.pathname + location.search);
  return '';
}

// Track only entries created by café navigation. Never go back past a deep link.
function panelDepth(): number {
  const depth = history.state?.cafeDepth;
  return depth === 1 || depth === 2 ? depth : 0;
}

function writePanel(hash: string, depth: number, push = false) {
  const oldURL = location.href;
  const url = location.pathname + location.search + hash;
  const state = depth ? { cafeDepth: depth } : null;
  if (push) history.pushState(state, '', url);
  else history.replaceState(state, '', url);
  window.dispatchEvent(new HashChangeEvent('hashchange', { oldURL, newURL: location.href }));
}

const initialRoute = readRoute();
function App() {
  const [id, set] = useState(initialRoute),
    ref = useRef<HTMLDialogElement>(null);
  const p = entries.find((a) => a.id === id);
  const appUrl = p && p.id !== 'contact' && p.links ? Object.values(p.links)[0] : undefined;
  const projectIndex = projects.findIndex(item => item.id === id);
  const traversing = useRef(false);
  const opener = useRef<HTMLElement | null>(null);
  const directoryScroll = useRef(0);
  const directoryItem = useRef('');
  function rememberOpener(event: MouseEvent<HTMLElement>) {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (!link.hash || traversing.current || location.hash) return;
    opener.current = link;
    writePanel(link.hash, 1, true);
  }
  useEffect(() => {
    function syncRoute() {
      traversing.current = false;
      const next = readRoute();
      flushSync(() => set(next));
    }
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    // Discard a pointer release that belongs to the preceding panel.
    let pressRoute: string | undefined;
    function startPress() { pressRoute = location.hash; }
    window.addEventListener('pointerdown', startPress, true);
    // A double tap can land on a different element after the first tap changes panels.
    let lastClick: { hash: string; time: number; x: number; y: number } | undefined;
    function guardRepeat(event: globalThis.MouseEvent) {
      if (!event.detail || event.button !== 0) return;
      const stalePress = pressRoute !== undefined && pressRoute !== location.hash;
      pressRoute = undefined;
      const { clientX: x, clientY: y, timeStamp: time } = event;
      if (stalePress || (lastClick && lastClick.hash !== location.hash && time - lastClick.time < 450 &&
          Math.hypot(x - lastClick.x, y - lastClick.y) <= 24)) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      lastClick = { hash: location.hash, time, x, y };
    }
    window.addEventListener('click', guardRepeat, true);
    import("./camera")
      .then((m) => m.start(document.querySelector("canvas")!, target => {
        // Only real scene picks create an entry above the café. Never infer it from Back.
        if (!location.hash && !traversing.current && entries.some(item => item.id === target)) {
          writePanel('#' + target, 1, true);
        }
      }))
      .catch(() => document.body.classList.add("fallback"));
    return () => {
      window.removeEventListener('pointerdown', startPress, true);
      window.removeEventListener('click', guardRepeat, true);
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);
  useLayoutEffect(() => {
    const d = ref.current!;
    if (!p) {
      d.close();
      const target = opener.current;
      if (target) {
        focusQuietly(target);
        if (document.activeElement !== target) focusQuietly(document.querySelector<HTMLElement>('header a[href="#projects"]')!);
      } else (document.activeElement as HTMLElement | null)?.blur();
      opener.current = null;
      return;
    }
    if (!d.open) d.showModal();
    const directory = p.id === 'projects';
    d.scrollTop = directory ? directoryScroll.current : 0;
    const selected = directory && directoryItem.current
      ? d.querySelector<HTMLElement>('a[href="#' + directoryItem.current + '"]') : null;
    if (selected) focusQuietly(selected);
    else d.querySelector<HTMLElement>('.panel-content')?.focus({ preventScroll: true });
  }, [p]);
  function close() {
    if (!location.hash || traversing.current) return;
    const depth = panelDepth();
    if (!depth) return writePanel('', 0);
    traversing.current = true;
    history.go(-depth);
  }
  const directory = (
    <section>
      {projects.map((a) => (
          <a key={a.id} href={"#" + a.id} onClick={() => { directoryItem.current = a.id; }}>
            {a.id === "rocket" ? "Sozin I" : a.title} ↗
            <span style={{display:"block",color:"#d6deeb",fontSize:14,lineHeight:1.4,marginTop:4}}>{a.subtitle}</span>
          </a>
        ))}
    </section>
  );
  return (
    <>
      <canvas aria-hidden="true" />
      <header onClickCapture={rememberOpener}>
        <a href="#" aria-label="Daniel Guller home">
          <img src="./moon.svg?v=2" width="25" height="25" alt="" />
          <span>Daniel Guller<small className="role-subtitle">Forward Deployed Software Engineer @ Palantir</small></span>
        </a>
        <nav>
          <a href="#projects">Projects</a>

          <a href="#resume">Résumé</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main onClickCapture={rememberOpener} hidden={!!p}>
        {entries.map((a) => (
          <a
            className="pin"
            key={a.id}
            id={a.id + "-pin"}
            aria-label={a.title}
            href={"#" + a.id}
          >
            <span style={{
              boxSizing:'border-box', maxWidth:'calc(100vw - 24px)', width:'max-content',
              whiteSpace:'normal', textAlign:'center', overflowWrap:'anywhere',
              transform:'translateX(clamp(calc(50% + 12px - var(--pin-x)), 0px, calc(100vw - var(--pin-x) - 50% - 12px)))',
            }}>{a.title}</span>
          </a>
        ))}
      </main>
      <footer hidden={!!p}>
        ↔　Drag to explore　 ·　 Select a glowing dot
      </footer>
      <article onClickCapture={rememberOpener}>
        <h1>Personal Portfolio</h1>
        {directory}
      </article>
      <dialog data-project={p?.id}
        ref={ref}
        aria-labelledby="title"
        onScroll={event => { if (id === 'projects') directoryScroll.current = event.currentTarget.scrollTop; }}
        onCancel={event => { event.preventDefault(); close(); }}
        onClick={(e) => {
          if (e.target === ref.current) return close();
          if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
          const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
          if (!link) return;
          e.preventDefault();
          if (link.hash === location.hash || traversing.current) return;
          const depth = panelDepth();
          if (id === 'projects') {
            // A directly linked directory needs a safe local café destination.
            if (!depth) {
              history.replaceState(null, '', location.pathname + location.search);
              history.pushState({ cafeDepth: 1 }, '', '#projects');
            }
            writePanel(link.hash, 2, true);
          } else if (link.hash === '#projects' && depth === 2) {
            traversing.current = true;
            history.back();
          } else {
            // Previous/Next replace the current detail instead of growing history.
            writePanel(link.hash, depth);
          }
        }}
      >
        {p && (
          <div key={p.id} className="panel-content" tabIndex={-1} style={{outline:"none"}}>
            <button aria-label="Close" onClick={close}>
              ×
            </button>
            {projectIndex >= 0 && id !== 'halflife' && (
              <span style={{display:'inline-flex', alignItems:'center', gap:14, minHeight:32, marginRight:36}}>
                <a href="#projects" style={{color:'#efbf83',fontSize:14,padding:'6px 0'}}>← Projects</a>
                <small>{p.object}</small>
              </span>
            )}
            {projectIndex < 0 && id !== 'resume' && <small>{p.object}</small>}
            {appUrl || id === 'resume' ? (
              <div style={{display:'flex', flexWrap:'wrap', alignItems:'center', columnGap:14,
                marginRight:36, marginBottom:id === 'resume' ? 16 : 0, color:'#efbf83'}}>
                <h1 id="title" style={{paddingRight:0, margin:id === 'pairanoia' ? '8px 0' : 0, color:'#fff4dc'}}>
                  {id === 'resume' ? p.object : p.title}
                </h1>
                {appUrl ? (
                  <ExternalLink href={appUrl} label={id === 'pairanoia' ? 'Play' : 'Open app'}
                    description={id === 'pairanoia' ? 'Play Pairanoia' : 'Open app: ' + p.title} />
                ) : <ExternalLink href={resumePdf} label="View PDF" description="View PDF of résumé" />}
              </div>
            ) : <h1 id="title">{p.title}</h1>}
            {id === "loominary" && (
              <ProjectPlayer active portrait
                alt="Loominary sample forecast, outfit swipes, locking a shirt and choosing what to wear"
                poster={new URL("./outfit.png", import.meta.url).href}
                src={new URL("./loominary.mp4", import.meta.url).href}
                webm={new URL("./loominary.webm", import.meta.url).href} />
            )}
            {id === "pairanoia" && (
              <ProjectPlayer active alt="Pairanoia demo with five players giving hints and voting"
                poster="https://dangul960.github.io/Pairanoia/round-preview.jpg?v=cast10"
                src="https://dangul960.github.io/Pairanoia/round-demo.mp4?v=cast10"
                webm="https://dangul960.github.io/Pairanoia/round-demo.webm?v=cast10" />
            )}
            {id === "chess" && <p style={{color:'#ffda9c',marginTop:0}}>UIUC Senior Design Honorable Mention · <strong>Top 20 of 103 teams</strong></p>}
            {id === "halflife" && <Tracker />}
            {id === "rocket" && <p style={{color:'#ffda9c',marginTop:0}}>Level 1 High Power Rocketry Certification</p>}
            {id !== "resume" && <p>{p.intro}</p>}
            {id === "chess" && <Gallery photos={chess} label="Remote chessboards" />}
            {id === "halflife" && <section>
              <h2>How the estimate works</h2>
              <p>HalfLife spreads each dose over the time you spend drinking, then adds the curves for all your drinks. Caffeine can keep rising after the last sip as absorption continues.</p>
              <div role="math" aria-label="A of t equals four D divided by the quantity four minus k, times the difference between e to the minus k t and e to the minus four t" style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'0.32em',margin:'1.1em auto',color:'#ffda9c',font:'clamp(16px, 4.7vw, 24px)/1.3 Georgia, serif',whiteSpace:'nowrap'}}>
                <span><i>A</i>(<i>t</i>) =</span>
                <span style={{display:'inline-grid',textAlign:'center'}}>
                  <span style={{borderBottom:'1px solid currentColor',paddingBottom:'0.1em'}}>4<i>D</i></span>
                  <span style={{padding:'0.1em 0.2em 0'}}>4 − <i>k</i></span>
                </span>
                <span>(<i>e</i><sup>−<i>kt</i></sup> − <i>e</i><sup>−4<i>t</i></sup>)</span>
              </div>
              <p>For a single dose of <i>D</i> mg taken at once, <i>A(t)</i> estimates the caffeine remaining in the body after <i>t</i> hours. The model assumes an absorption rate of 4 per hour and an elimination rate of <i>k</i> = ln(2)/<i>h</i>, where <i>h</i> is the half-life in hours.</p>
            </section>}
            {id === "rocket" && <Gallery photos={flight} label="Rocket flight" />}
            {id === "resume" && p.profile && (
              <section className="cv">
                <div className="cv-entry">
                  <img className="cv-logo" src={palantir} alt="" />
                  <div>
                    <h3>Current role</h3>
                    <p className="cv-primary">{p.profile.employer}</p>
                    <p className="cv-secondary">{p.profile.role}</p>
                  </div>
                </div>
                <div className="cv-entry">
                  <img className="cv-logo" src={northrop} alt="" style={{filter:'brightness(0) invert(1)',transform:'scale(1.6)'}} />
                  <div>
                    <h3>Previous roles</h3>
                    <p className="cv-primary">Northrop Grumman</p>
                    <p className="cv-secondary">Electronic Hardware Engineering Intern · 2025</p>
                    <p className="cv-secondary">Software Engineering Intern · 2024</p>
                  </div>
                </div>
                <div className="cv-entry">
                  <img className="cv-logo" src={illinois} alt="" />
                  <div>
                    <h3>Education</h3>
                    <p className="cv-primary">{p.profile.university}</p>
                    <dl>
                      <dt>Major</dt><dd>{p.profile.major}</dd>
                      <dt>Minor</dt><dd>{p.profile.minor}
                        <span className="cv-secondary">{p.profile.focus}</span>
                      </dd>
                    </dl>
                  </div>
                </div>
                <h3 style={{gridColumn:"1/-1"}}>Full résumé</h3>
                <a
                  href={resumePdf} style={{padding:0}}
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
                <figcaption style={{display:'flex',justifyContent:'flex-end',marginTop:0}}>
                  <ExternalLink href={'https://youtu.be/' + p.youtube} label="Watch on YouTube" description={'Watch on YouTube: ' + p.title} />
                </figcaption>
              </figure>
            )}
            {p.detail && <p>{p.detail}</p>}
            {p.highlights && <section style={{borderTop:'1px solid #ffffff29',marginTop:20,paddingTop:4}}>
              <h2>Engineering highlights</h2>
              <ul style={{paddingLeft:20,lineHeight:1.48}}>{p.highlights.map(point => <li key={point} style={{marginBottom:8}}>{point}</li>)}</ul>
            </section>}
            {id !== "resume" && p.story?.map(([title, body]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{body}</p>
              </section>
            ))}
            {p.stack && <p className="stack">{p.stack.join(" · ")}</p>}
            {id === "contact" && <section>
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
                  {id === 'contact' && (
                    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'-4px',marginRight:11,color:'#efbf83'}}>
                      {url.startsWith('mailto:') ? <><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></> :
                       url.startsWith('tel:') ? <path d="M5 3h3l2 5-2.5 2.4a16 16 0 0 0 6.1 6.1L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z"/> :
                       <><rect x="2" y="2" width="20" height="20" rx="3"/><circle cx="7" cy="7" r="1.3" fill="currentColor" stroke="none"/><path strokeWidth="2.5" d="M7 11v6m4-6v6m0-3a3 3 0 0 1 6 0v3"/></>}
                    </svg>
                  )}
                  {k} ↗
                </a>
              ))}
            </section>}
            {projectIndex >= 0 && <ProjectNavigation index={projectIndex} />}
          </div>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
