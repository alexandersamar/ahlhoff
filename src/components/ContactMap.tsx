"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { buttonClassName, ButtonArrow } from "@/components/Button";
import { allowMap, CONSENT_EVENT, mapAllowed } from "@/lib/consent";
import { useLocale } from "@/lib/use-locale";

// Kaiserdamm 31, 14057 Berlin (OpenStreetMap geocoding) — MapLibre order: [lng, lat]
const POSITION: [number, number] = [13.2788755, 52.5100709];
const ZOOM = 16;
// OpenFreeMap: free vector tiles, no key, commercial use allowed. Other styles: positron, bright
const STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Kaiserdamm+31,+14057+Berlin";
// Opens Google Maps with directions to the office from the visitor's current location
const ROUTE_URL = "https://www.google.com/maps/dir/?api=1&destination=Kaiserdamm+31,+14057+Berlin";

type Status = "idle" | "loading" | "ready" | "error";

/** Map pin: blue drop + Ahlhoff mark (clipped to the drop shape) + white border. Figma 50×60. */
function MapPin() {
  return (
    <span className="relative block h-[60px] w-[50px]">
      <Image src="/images/contact/pin-bg.svg" alt="" width={50} height={60} className="absolute inset-0" />
      <span
        className="absolute top-0 -left-[5px] size-[60px]"
        style={{
          maskImage: "url(/images/contact/pin-mask.svg)",
          maskSize: "50px 60px",
          maskPosition: "5px 0",
          maskRepeat: "no-repeat",
        }}
      >
        <Image src="/images/contact/pin-icon.svg" alt="" width={60} height={60} />
      </span>
      <Image src="/images/contact/pin-border.svg" alt="" width={50} height={60} className="absolute inset-0" />
    </span>
  );
}

/**
 * Office map: interactive vector map (MapLibre + OpenFreeMap "Liberty", no API key) with our pin. MapLibre and the
 * tiles load once the section is near the viewport; until then — or if loading fails (e.g. no WebGL) — a light
 * placeholder with our pin is shown.
 * DSGVO: the tiles come from openfreemap.org, so nothing loads before consent — "Alle akzeptieren" in the cookie
 * notice, or the switch on the map's consent card (client's pick: variant 7), see `@/lib/consent`.
 */
export default function ContactMap({ className = "" }: { className?: string }) {
  const en = useLocale() === "en";
  const rootRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  // Detached element the pin is portalled into; MapLibre mounts it as the marker element.
  // Created together with status "loading", so it also triggers the map init below.
  const [pinHost, setPinHost] = useState<HTMLDivElement | null>(null);
  // consent: null until read on the client (no consent card flash for visitors who already agreed)
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const gate = useRef({ near: false, allowed: false, started: false });

  // Load once the map is near the viewport AND allowed (called from both of those signals)
  const start = useCallback(() => {
    const g = gate.current;
    if (!g.near || !g.allowed || g.started) return;
    g.started = true;
    const host = document.createElement("div");
    host.title = "Dr. Ahlhoff GmbH, Kaiserdamm 31";
    setPinHost(host);
    setStatus("loading");
  }, []);

  useEffect(() => {
    const sync = () => {
      gate.current.allowed ||= mapAllowed();
      setAllowed(gate.current.allowed);
      start();
    };
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, [start]);

  // The map is about to scroll into view
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        gate.current.near = true;
        start();
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [start]);

  useEffect(() => {
    if (!pinHost || !mapRef.current) return;
    const container = mapRef.current;
    let cancelled = false;
    let destroy: (() => void) | undefined;

    (async () => {
      try {
        const { Map, Marker, NavigationControl, setWorkerUrl } = await import("maplibre-gl"); // client only (WebGL)
        if (cancelled) return;
        setWorkerUrl("/vendor/maplibre-gl-worker.mjs"); // copied by scripts/copy-maplibre-worker.mjs
        const map = new Map({
          container,
          style: STYLE_URL,
          center: POSITION,
          zoom: ZOOM,
          minZoom: 10,
          attributionControl: { compact: true },
          // page scroll keeps working: zoom with Ctrl/⌘ + scroll, move with two fingers on touch
          cooperativeGestures: true,
          locale: en
            ? {
                "CooperativeGesturesHandler.WindowsHelpText": "Use Ctrl + scroll to zoom the map",
                "CooperativeGesturesHandler.MacHelpText": "Use ⌘ + scroll to zoom the map",
                "CooperativeGesturesHandler.MobileHelpText": "Use two fingers to move the map",
                "NavigationControl.ZoomIn": "Zoom in",
                "NavigationControl.ZoomOut": "Zoom out",
              }
            : {
                "CooperativeGesturesHandler.WindowsHelpText": "Strg + Scrollen zum Zoomen der Karte",
                "CooperativeGesturesHandler.MacHelpText": "⌘ + Scrollen zum Zoomen der Karte",
                "CooperativeGesturesHandler.MobileHelpText": "Karte mit zwei Fingern bewegen",
                "NavigationControl.ZoomIn": "Vergrößern",
                "NavigationControl.ZoomOut": "Verkleinern",
              },
        });
        map.addControl(new NavigationControl({ showCompass: false }), "top-left");
        new Marker({ element: pinHost, anchor: "bottom" }).setLngLat(POSITION).addTo(map);
        destroy = () => map.remove();

        // Style/tiles unreachable (offline, blocked) → keep the placeholder
        const timeout = setTimeout(() => !cancelled && setStatus((s) => (s === "loading" ? "error" : s)), 15000);
        map.once("load", () => {
          clearTimeout(timeout);
          // the compact attribution starts expanded (a full-width strip at the bottom that would cover "Route planen");
          // collapse it to its "i" button — the OSM credit stays one tap away
          const attrib = container.querySelector(".maplibregl-ctrl-attrib");
          attrib?.classList.remove("maplibregl-compact-show");
          attrib?.removeAttribute("open");
          if (!cancelled) setStatus("ready");
        });
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [pinHost, en]);

  const interactive = status === "loading" || status === "ready";

  return (
    <div
      ref={rootRef}
      // isolate: keep the map's controls/overlays below the sticky header. The 1px dark/10 frame (Figma "map" 9403:6446,
      // inside stroke) is an ::after on top of the map — like Figma, which draws a frame's stroke above its content.
      className={`relative isolate min-h-[320px] overflow-clip bg-white after:pointer-events-none after:absolute after:inset-0 after:z-[1002] after:border after:border-dark/10 sm:min-h-[400px] ${className}`}
    >
      {/* Interactive map */}
      {interactive && (
        // wrapper: maplibre-gl.css forces `position: relative` on the map container itself
        <div className="absolute inset-0 bg-light" role="region" aria-label={en ? "Map: Kaiserdamm 31, 14057 Berlin" : "Karte: Kaiserdamm 31, 14057 Berlin"}>
          <div ref={mapRef} className="size-full" />
        </div>
      )}
      {pinHost && createPortal(<MapPin />, pinHost)}

      {/* Placeholder while the live map loads: light surface with our pin, fades out. If the map can't load, the static
          map from Figma (9403:6446) is shown under the pin instead. */}
      <div
        aria-hidden={interactive}
        className={`pointer-events-none absolute inset-0 z-[1000] flex items-center justify-center bg-light transition-opacity duration-500 ${
          status === "ready" ? "opacity-0" : ""
        }`}
      >
        {status === "error" && (
          <Image src="/images/contact/map.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        )}
        <MapPin />
      </div>

      {allowed !== null && (
        <MapConsent
          allowed={allowed}
          onAllow={() => {
            gate.current.allowed = true; // counts even if storage is blocked
            allowMap(); // fires CONSENT_EVENT → sync() → start()
          }}
        />
      )}

      {/* Directions in Google Maps — always available, bottom-left on every step (the collapsed attribution sits bottom-right) */}
      <a
        href={ROUTE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${buttonClassName("primary", "sm")} absolute bottom-5 left-5 z-[1001]`}
      >
        {en ? "Plan route" : "Route planen"}
        <span className="sr-only">{en ? " (Google Maps, opens in a new tab)" : " (Google Maps, öffnet in neuem Tab)"}</span>
        <ButtonArrow />
      </a>
    </div>
  );
}

/**
 * Consent card over the map (variant 7 "switch"): blurred static map, a card with the cookie and an
 * "Externe Inhalte erlauben" switch. Flipping it slides the knob, then the card fades out and the live map loads.
 */
function MapConsent({ allowed, onAllow }: { allowed: boolean; onAllow: () => void }) {
  const en = useLocale() === "en";
  const [flipped, setFlipped] = useState(false);
  const on = flipped || allowed;
  // keep the overlay mounted for its fade-out after consent
  const [gone, setGone] = useState(allowed);

  useEffect(() => {
    if (!allowed) return;
    const t = setTimeout(() => setGone(true), 600);
    return () => clearTimeout(t);
  }, [allowed]);

  if (gone) return null;

  const flip = () => {
    if (on) return;
    setFlipped(true);
    setTimeout(onAllow, 450); // let the knob finish its slide first
  };

  return (
    <div
      className={`absolute inset-0 z-[1000] overflow-hidden transition-opacity duration-500 ${allowed ? "pointer-events-none opacity-0" : ""}`}
    >
      <Image src="/images/contact/map.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="scale-105 object-cover blur-[4px]" />
      <div className="absolute inset-0 grid place-items-center bg-light/70 p-5">
        <div className="flex w-full max-w-[340px] flex-col gap-4 bg-white p-5 shadow-3">
          <div className="flex items-center gap-3">
            <Image src="/images/ui/cookie.svg" alt="" width={30} height={30} className="shrink-0" />
            <label htmlFor="map-consent" className="flex-1 text-[15px] leading-[20px] font-extrabold">
              {en ? "Allow external content" : "Externe Inhalte erlauben"}
            </label>
            <button
              id="map-consent"
              type="button"
              role="switch"
              aria-checked={on}
              onClick={flip}
              className={`relative h-7 w-12 shrink-0 rounded-pill transition-colors ${on ? "bg-blue" : "bg-dark/20"}`}
            >
              <span
                className={`absolute top-1 left-1 size-5 rounded-full bg-white shadow-3 transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] ${on ? "translate-x-5" : ""}`}
              />
            </button>
          </div>
          <p className="text-[13px] leading-[18px] text-dark/60">
            {en ? "Loading the map sends your IP address to OpenFreeMap." : "Beim Laden der Karte wird Ihre IP-Adresse an OpenFreeMap übertragen."}
          </p>
        </div>
      </div>
    </div>
  );
}
