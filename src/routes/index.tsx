import type { CSSProperties } from "react";
import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Pagamento confirmado" }] }),
  staticData: { importedDocument: { html: { "lang": "pt-AO" }, body: {  } } },
  component: Index,
});

function Index() {
  useImportedLayout();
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
          <div data-ce="vturb-smartplayer" className="block [width:100%]" style={{ margin: "0px auto", maxWidth: "var(--player-vertical-width, 400px)", "--style-background-80": "#1890FFcc", "--style-foreground-80": "#FFFFFFcc" } as CSSProperties} id="vid-6afb085a33e301bfa50d118b" data-site-import-responsive="18" {...({ "original-id": "vid-6afb085a33e301bfa50d118b", "vturb-player-intersection-element": "" } as any)}>
            <div className="relative [width:100%] [z-index:0]" style={{ padding: "177.22% 0px 0px" }}>
              <img className="absolute [top:0px] [left:0px] [width:100%] [height:100%] object-cover block" src="/site-assets/8418c1594a1a33f3.jpg" />
            </div>
          </div>
        </div>
        <div className="cta-zone items-center flex flex-none justify-center w-full">
          <a className="cta items-center [background:linear-gradient(180deg,#ffe24d,var(--yellow))] rounded-[16px] text-[#111111] text-[clamp(18px,5.2vw,24px)] font-black gap-[10px] justify-center tracking-[0.01em] max-w-[440px] text-center no-underline uppercase w-full" href="https://kubopay.online/checkout/saque-instantaneo-ac3112" id="cta" rel="noopener">{"\n      "}<svg className="flex-none h-[1.1em] w-[1.1em]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 1 4 13.5h6.2L9 23l10-13.2h-6.4z" /></svg>{"\n      "}<span>PULAR A FILA</span>{"\n      "}<svg className="flex-none h-[1.1em] w-[1.1em]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5.5 19.5 12 13 18.5" /></svg>{"\n    "}</a>
        </div>
      </main>
      <video className="fixed [top:-1px] [left:-1px] [width:1px] [height:1px] pointer-events-none [z-index:9] bg-transparent block object-fill" style={{ opacity: "0" }} aria-hidden="true" tabIndex={-1} src="/site-assets/0c2d426313e02535.mp4" playsInline preload="auto" />
    </>
  );
}


function useImportedLayout() {
  useEffect(() => {
    const loopingVideos = Array.from(
      document.querySelectorAll<HTMLVideoElement>("video[loop]:not([autoplay]):not([controls])"),
    )
      .filter((video) => video.muted && !video.closest("[data-site-import-carousel-store]"))
      .slice(0, 32);
    const videoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      }
    });
    loopingVideos.forEach((video) => videoObserver.observe(video));
    return () => {
      videoObserver.disconnect();
      loopingVideos.forEach((video) => video.pause());
    };
  }, []);
}
