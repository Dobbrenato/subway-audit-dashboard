import type { CSSProperties } from "react";
import { createElement, useEffect, useState } from "react";
import { advancePlayback, type PlaybackProgress } from "../lib/playback-progress";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Pagamento confirmado" },
    { name: "description", content: "O seu pagamento foi processado. Assista ao vídeo para continuar." },
    { property: "og:title", content: "Pagamento confirmado" },
    { property: "og:description", content: "O seu pagamento foi processado. Assista ao vídeo para continuar." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  staticData: { importedDocument: { html: { "lang": "pt-AO" }, body: {  } } },
  component: Index,
});

function Index() {
  const { revealed, checkout } = useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="line top [background:linear-gradient(90deg,transparent,var(--red)_18%,var(--red)_82%,transparent)] h-[4px] left-0 pointer-events-none fixed right-0 top-0 z-5" />
      <div className="line [background:linear-gradient(90deg,transparent,var(--red)_18%,var(--red)_82%,transparent)] bottom-0 h-[4px] left-0 pointer-events-none fixed right-0 z-5" />
      <main className="page items-center flex flex-col max-w-[560px] min-h-dvh w-full">
        <div className="check [background:radial-gradient(circle_at_50%_40%,rgb(44,240,122),rgb(16,181,82))] rounded-[50%] grid flex-none place-items-center" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h1 className="items-center flex text-[clamp(34px,10.5vw,56px)] italic font-black gap-[10px] justify-center tracking-[-0.02em] leading-none whitespace-nowrap"><span className="sl inline-flex gap-[3px]" aria-hidden="true"><i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--red) block h-[0.8em] w-[5px]" /><i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--red) block h-[0.8em] w-[5px]" /></span>Parabéns!<span className="sl inline-flex gap-[3px]" aria-hidden="true"><i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--red) block h-[0.8em] w-[5px]" /><i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--red) block h-[0.8em] w-[5px]" /></span></h1>
        <p className="sub text-[clamp(17px,4.9vw,24px)] font-medium leading-tight text-center">O seu <b className="text-(--yellow) font-extrabold">pagamento</b> foi processado.</p>
        <div className="video bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black rounded-[14px] flex-none overflow-hidden">
          {createElement("vturb-smartplayer", {
            id: "vid-6afb085a33e301bfa50d118b",
            style: { display: "block", margin: "0 auto", width: "100%", maxWidth: "400px" } as CSSProperties,
          })}
        </div>
        <div className="cta-zone items-center flex flex-none justify-center w-full">
          <a className="cta items-center [background:linear-gradient(180deg,#ffe24d,var(--yellow))] rounded-[16px] text-[#111111] text-[clamp(18px,5.2vw,24px)] font-black gap-[10px] justify-center tracking-[0.01em] max-w-[440px] text-center no-underline uppercase w-full" href={checkout} hidden={!revealed} aria-hidden={!revealed} tabIndex={revealed ? undefined : -1} id="cta" rel="noopener">{"\n      "}<svg className="flex-none h-[1.1em] w-[1.1em]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 1 4 13.5h6.2L9 23l10-13.2h-6.4z" /></svg>{"\n      "}<span>PULAR A FILA</span>{"\n      "}<svg className="flex-none h-[1.1em] w-[1.1em]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5.5 19.5 12 13 18.5" /></svg>{"\n    "}</a>
        </div>
      </main>

    </>
  );
}


function findPlayerVideo(root: Element | ShadowRoot, depth = 0): HTMLVideoElement | null {
  if (depth > 4) return null;
  const video = root.querySelector("video");
  if (video) return video;
  for (const element of root.querySelectorAll("*")) {
    if (element.shadowRoot) {
      const nested = findPlayerVideo(element.shadowRoot, depth + 1);
      if (nested) return nested;
    }
  }
  return null;
}

function useImportedLayout() {
  const [revealed, setRevealed] = useState(false);
  const [checkout, setCheckout] = useState("https://kubopay.online/checkout/saque-instantaneo-ac3112");
  useEffect(() => {
    setCheckout("https://kubopay.online/checkout/saque-instantaneo-ac3112" + window.location.search);
    const scriptUrl = "https://scripts.converteai.net/488e58f1-4783-4d56-b356-8404d24780ca/players/6afb085a33e301bfa50d118b/v4/player.js";
    if (!document.querySelector(`script[src="${scriptUrl}"]`)) {
      const script = document.createElement("script");
      script.src = scriptUrl;
      script.async = true;
      document.head.appendChild(script);
    }
    const host = document.getElementById("vid-6afb085a33e301bfa50d118b");
    let progress: PlaybackProgress = { accumulated: 0, position: null, wall: null };
    let eventPosition: number | null = null;
    let eventAt = 0;
    const onTime = (event: Event) => {
      const detail: unknown = (event as CustomEvent<unknown>).detail;
      if (detail && typeof detail === "object") {
        const values = detail as Record<string, unknown>;
        const value = values["currentTime"] ?? values["time"];
        if (typeof value === "number" && Number.isFinite(value)) {
          eventPosition = value;
          eventAt = performance.now();
        }
      }
    };
    host?.addEventListener("timeupdate", onTime);
    const timer = window.setInterval(() => {
      const now = performance.now();
      const hostTime: unknown = host && Reflect.get(host, "currentTime");
      const video = host && findPlayerVideo(host.shadowRoot ?? host);
      const position = typeof hostTime === "number" && Number.isFinite(hostTime)
        ? hostTime : video?.currentTime ?? (now - eventAt < 1200 ? eventPosition : null);
      progress = advancePlayback(progress, position, now);
      if (progress.accumulated >= 45) {
        setRevealed(true);
        window.clearInterval(timer);
      }
    }, 250);
    return () => {
      window.clearInterval(timer);
      host?.removeEventListener("timeupdate", onTime);
    };
  }, []);
  return { revealed, checkout };
}
