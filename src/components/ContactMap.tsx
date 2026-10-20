"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { buttonClassName, ButtonArrow } from "@/components/Button";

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
 * TODO: gate loading behind the cookie consent (DSGVO: tiles are requested from openfreemap.org).
 */
export default function ContactMap({ className = "" }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  // Detached element the pin is portalled into; MapLibre mounts it as the marker element.
  // Created together with status "loading", so it also triggers the map init below.
  const [pinHost, setPinHost] = useState<HTMLDivElement | null>(null);

  // Start loading when the map is about to scroll into view
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const host = document.createElement("div");
        host.title = "Dr. Ahlhoff GmbH, Kaiserdamm 31";
        setPinHost(host);
        setStatus("loading");
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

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
          locale: {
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
  }, [pinHost]);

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
        <div className="absolute inset-0 bg-light" role="region" aria-label="Karte: Kaiserdamm 31, 14057 Berlin">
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

      {/* Directions in Google Maps — always available; top-right on phones so it clears the attribution */}
      <a
        href={ROUTE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${buttonClassName("primary", "sm")} absolute top-[10px] right-[10px] z-[1001] sm:top-auto sm:right-auto sm:bottom-5 sm:left-5`}
      >
        Route planen
        <span className="sr-only"> (Google Maps, öffnet in neuem Tab)</span>
        <ButtonArrow />
      </a>
    </div>
  );
}
