import { useEffect, useMemo, useRef, useState } from "react";
import type { GeoJSONSource, Map as MlMap, Popup } from "maplibre-gl";
import { CATEGORIES, PLACES, RUN_ROUTE, type WorkCategory, type WorkPlace } from "@/data/workcation";

type FeatureCollection = {
  type: "FeatureCollection";
  features: Feature[];
};

type Feature = {
  type: "Feature";
  properties: Record<string, string>;
  geometry:
    | { type: "Point"; coordinates: [number, number] }
    | { type: "Polygon"; coordinates: [number, number][][] }
    | { type: "LineString"; coordinates: [number, number][] };
};

const EMPTY: FeatureCollection = { type: "FeatureCollection", features: [] };

const CATEGORY_COLOR: unknown[] = [
  "match",
  ["get", "category"],
  "coworking",
  "#1E4A78",
  "cafe",
  "#E8A33D",
  "escape",
  "#C65D3B",
  "activity",
  "#5E9E6E",
  "venue",
  "#6E6A63",
  "#1E4A78",
];

type Props = { runNonce?: number };

export function WorkcationMap({ runNonce = 0 }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MlMap | null>(null);
  const popupRef = useRef<Popup | null>(null);
  const [ready, setReady] = useState(false);
  const [on, setOn] = useState<Record<WorkCategory, boolean>>({
    coworking: true,
    cafe: true,
    escape: true,
    activity: true,
    venue: true,
  });
  const [showRun, setShowRun] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [bounds, setBounds] = useState<{ west: number; south: number; east: number; north: number; center: [number, number] } | null>(null);
  const seenNonce = useRef(0);

  const visible = useMemo(() => PLACES.filter((place) => on[place.category]), [on]);
  const inView = useMemo(() => {
    if (!bounds) return visible;
    const [clng, clat] = bounds.center;
    return visible
      .filter((p) => p.lng >= bounds.west && p.lng <= bounds.east && p.lat >= bounds.south && p.lat <= bounds.north)
      .map((p) => ({ ...p, dist: haversine(clat, clng, p.lat, p.lng) }))
      .sort((a, b) => a.dist - b.dist);
  }, [visible, bounds]);
  const shown = expanded ? inView : inView.slice(0, 6);
  const counts = useMemo(() => {
    const tally = Object.fromEntries(CATEGORIES.map((cat) => [cat.id, 0])) as Record<WorkCategory, number>;
    for (const place of PLACES) tally[place.category] += 1;
    return tally;
  }, []);
  const allOn = CATEGORIES.every((cat) => on[cat.id]);

  useEffect(() => {
    if (runNonce > seenNonce.current) {
      seenNonce.current = runNonce;
      setShowRun(true);
    }
  }, [runNonce]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    let map: MlMap | null = null;
    let onDoc: ((event: MouseEvent) => void) | null = null;

    async function boot() {
      const ml = await import("maplibre-gl");
      const worker = await import("maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url");
      ml.setWorkerUrl((worker as { default: string }).default);
      await import("maplibre-gl/dist/maplibre-gl.css");
      if (cancelled || !host.current) return;

      map = new ml.Map({
        container: host.current,
        style: "https://tiles.openfreemap.org/styles/positron",
        center: [-8.611, 41.1496],
        zoom: 13.5,
        minZoom: 11,
        maxZoom: 18,
        attributionControl: false,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        scrollZoom: false,
      });
      map.touchZoomRotate.disableRotation();
      map.keyboard.disableRotation();
      map.addControl(
        new ml.AttributionControl({
          customAttribution:
            '<a href="https://openfreemap.org">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/">OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }),
        "bottom-right",
      );
      map.addControl(new ml.NavigationControl({ showCompass: false, showZoom: true }), "top-right");

      const container = map.getContainer();
      onDoc = (event: MouseEvent) => {
        if (!map) return;
        if (container.contains(event.target as Node)) map.scrollZoom.enable();
        else map.scrollZoom.disable();
      };
      document.addEventListener("click", onDoc);

      map.on("load", () => {
        if (!map) return;
        soften(map);
        const updateBounds = () => {
          if (!map) return;
          const b = map.getBounds();
          const c = map.getCenter();
          setBounds({ west: b.getWest(), south: b.getSouth(), east: b.getEast(), north: b.getNorth(), center: [c.lng, c.lat] });
        };
        map.on("moveend", updateBounds);
        updateBounds();
        map.addSource("places", {
          type: "geojson",
          data: placesCollection(PLACES),
          cluster: true,
          clusterRadius: 40,
          clusterMaxZoom: 15,
        });
        map.addSource("route", {
          type: "geojson",
          data: {
            type: "Feature",
            properties: {},
            geometry: { type: "LineString", coordinates: RUN_ROUTE.map(([lat, lng]) => [lng, lat]) },
          },
        });
        map.addSource("rings", { type: "geojson", data: EMPTY });

        map.addLayer({
          id: "walk-rings",
          type: "fill",
          source: "rings",
          filter: ["==", ["get", "role"], "ring"],
          paint: { "fill-color": CATEGORY_COLOR as never, "fill-opacity": 0.08 },
        });
        map.addLayer({
          id: "walk-rings-line",
          type: "line",
          source: "rings",
          filter: ["==", ["get", "role"], "ring"],
          paint: { "line-color": CATEGORY_COLOR as never, "line-width": 1, "line-dasharray": [2, 2] },
        });
        map.addLayer({
          id: "walk-labels",
          type: "symbol",
          source: "rings",
          filter: ["==", ["get", "role"], "label"],
          layout: {
            "text-field": ["get", "label"],
            "text-font": ["Noto Sans Regular"],
            "text-size": 11,
            "text-anchor": "center",
          },
          paint: { "text-color": "#161514", "text-halo-color": "#F3EFE6", "text-halo-width": 1.2 },
        });
        map.addLayer({
          id: "route",
          type: "line",
          source: "route",
          layout: { visibility: "none", "line-cap": "round", "line-join": "round" },
          paint: { "line-color": "#1E4A78", "line-width": 3, "line-dasharray": [2, 2] },
        });
        map.addLayer({
          id: "clusters",
          type: "circle",
          source: "places",
          filter: ["has", "point_count"],
          paint: {
            "circle-color": "#1E4A78",
            "circle-radius": ["step", ["get", "point_count"], 16, 10, 20, 30, 26],
            "circle-stroke-width": 2,
            "circle-stroke-color": "#F3EFE6",
          },
        });
        map.addLayer({
          id: "cluster-count",
          type: "symbol",
          source: "places",
          filter: ["has", "point_count"],
          layout: {
            "text-field": ["to-string", ["get", "point_count"]],
            "text-font": ["Noto Sans Bold"],
            "text-size": 12,
          },
          paint: { "text-color": "#F3EFE6" },
        });
        map.addLayer({
          id: "places",
          type: "circle",
          source: "places",
          filter: ["!", ["has", "point_count"]],
          paint: {
            "circle-color": CATEGORY_COLOR as never,
            "circle-radius": 7,
            "circle-stroke-width": 2,
            "circle-stroke-color": "#ffffff",
          },
        });
        map.addLayer({
          id: "places-label",
          type: "symbol",
          source: "places",
          filter: ["!", ["has", "point_count"]],
          minzoom: 15,
          layout: {
            "text-field": ["get", "name"],
            "text-font": ["Noto Sans Regular"],
            "text-size": 11,
            "text-offset": [0, 0.9],
            "text-anchor": "top",
          },
          paint: { "text-color": "#161514", "text-halo-color": "#F3EFE6", "text-halo-width": 1.2 },
        });

        const point = () => map?.getCanvas();
        for (const layer of ["clusters", "places"]) {
          map.on("mouseenter", layer, () => {
            const canvas = point();
            if (canvas) canvas.style.cursor = "pointer";
          });
          map.on("mouseleave", layer, () => {
            const canvas = point();
            if (canvas) canvas.style.cursor = "";
          });
        }

        map.on("click", "clusters", async (event) => {
          if (!map) return;
          const feature = event.features?.[0];
          if (!feature || feature.geometry.type !== "Point") return;
          const clusterId = feature.properties?.cluster_id;
          const source = map.getSource("places") as GeoJSONSource;
          const zoom = await source.getClusterExpansionZoom(Number(clusterId));
          const [lng, lat] = feature.geometry.coordinates;
          map.easeTo({ center: [lng, lat], zoom });
        });

        map.on("click", "places", (event) => {
          const id = event.features?.[0]?.properties?.id;
          const place = PLACES.find((item) => item.id === id);
          if (place) openPlace(map!, ml, place, false);
        });

        mapRef.current = map;
        setReady(true);
      });
    }

    function openPlace(map: MlMap, ml: typeof import("maplibre-gl"), place: WorkPlace, fly: boolean) {
      const ignore = { current: true };
      popupRef.current?.remove();
      ignore.current = false;
      const popup = new ml.Popup({
        closeButton: true,
        maxWidth: "280px",
        className: "opo-ticket-popup",
        offset: 14,
      })
        .setLngLat([place.lng, place.lat])
        .setHTML(popupHtml(place))
        .addTo(map);
      popupRef.current = popup;
      setSelected(place.id);
      popup.on("close", () => {
        if (ignore.current) return;
        clearRings(map);
        setSelected((current) => (current === place.id ? null : current));
      });
      popup.getElement()?.querySelector("button[data-walk]")?.addEventListener("click", (event) => {
        event.preventDefault();
        setRings(map, place);
      });
      if (fly) map.flyTo({ center: [place.lng, place.lat], zoom: 16, essential: true });
    }

    (host.current as HTMLDivElement & { openPlace?: (id: string) => void }).openPlace = (id: string) => {
      const place = PLACES.find((item) => item.id === id);
      const current = mapRef.current;
      if (!place || !current) return;
      void import("maplibre-gl").then((ml) => openPlace(current, ml, place, true));
    };

    boot();
    return () => {
      cancelled = true;
      if (onDoc) document.removeEventListener("click", onDoc);
      popupRef.current?.remove();
      map?.remove();
      mapRef.current = null;
      setReady(false);
    };
  }, []);

  const fitted = useRef(false);
  const selectedRef = useRef<string | null>(null);
  selectedRef.current = selected;

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const source = map.getSource("places") as GeoJSONSource | undefined;
    source?.setData(placesCollection(visible));
    map.setLayoutProperty("route", "visibility", showRun ? "visible" : "none");
    if (selectedRef.current && !visible.some((place) => place.id === selectedRef.current)) popupRef.current?.remove();
    if (!visible.length) return;
    const bounds = visible.reduce(
      (box, place) => {
        box[0] = Math.min(box[0], place.lng);
        box[1] = Math.min(box[1], place.lat);
        box[2] = Math.max(box[2], place.lng);
        box[3] = Math.max(box[3], place.lat);
        return box;
      },
      [180, 90, -180, -90],
    );
    map.fitBounds(
      [
        [bounds[0], bounds[1]],
        [bounds[2], bounds[3]],
      ],
      { padding: 60, maxZoom: fitted.current ? 15 : 13.5, duration: fitted.current ? 500 : 0 },
    );
    fitted.current = true;
  }, [visible, showRun, ready]);

  function openFromList(id: string) {
    const opener = (host.current as HTMLDivElement & { openPlace?: (id: string) => void } | null)?.openPlace;
    opener?.(id);
  }

  return (
    <div className="mt-6">
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setOn({ coworking: true, cafe: true, escape: true, activity: true, venue: true })}
          className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium ${allOn ? "border-tile bg-tile text-paper" : "border-line bg-card text-ink"}`}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setOn((current) => ({ ...current, [cat.id]: !current[cat.id] }))}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
              on[cat.id] ? "border-ink bg-card text-ink" : "border-line bg-paper text-muted"
            }`}
          >
            <span className="size-2 rounded-full" style={{ background: cat.color }} aria-hidden="true" />
            {cat.label}
            <span className="tabular-nums text-faint">{counts[cat.id]}</span>
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowRun((value) => !value)}
          className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
            showRun ? "border-ink bg-card text-ink" : "border-line bg-paper text-muted"
          }`}
        >
          <span className="size-2 rounded-full bg-[#1E4A78]" aria-hidden="true" />
          Running route
        </button>
      </div>
      <div className="mt-4 h-[70vh] w-full overflow-hidden rounded-2xl border border-[#E6E0D4] shadow-[0_8px_24px_rgba(20,32,43,0.06)] md:h-[560px]">
        <div ref={host} className="h-full w-full" />
      </div>
      <ul className="mt-4 overflow-hidden rounded-2xl border border-[#E6E0D4]">
        <li className="border-b border-[#E6E0D4] bg-card px-4 py-2 text-xs text-muted">
          {inView.length} places in view
        </li>
        {shown.length === 0 ? (
          <li className="px-4 py-6 text-sm text-muted">No places in view. Zoom out or turn on more layers.</li>
        ) : (
          shown.map((place) => {
            const cat = CATEGORIES.find((item) => item.id === place.category);
            return (
              <li key={place.id} className="border-t border-[#E6E0D4] first:border-t-0">
                <button
                  type="button"
                  onClick={() => openFromList(place.id)}
                  className={`flex w-full items-start gap-3 px-4 py-3 text-left ${selected === place.id ? "bg-card" : "bg-paper"}`}
                >
                  <span className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ background: cat?.color }} aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">{place.name}</span>
                    <span className="text-[10px] tracking-widest text-faint uppercase">{cat?.label}</span>
                    <span className="block text-sm text-muted">{place.oneLiner}</span>
                  </span>
                </button>
              </li>
            );
          })
        )}
        {inView.length > 6 ? (
          <li className="border-t border-[#E6E0D4] px-4 py-2">
            <button type="button" onClick={() => setExpanded((v) => !v)} className="text-xs text-tile hover:underline">
              {expanded ? "Show fewer" : `Show all ${inView.length}`}
            </button>
          </li>
        ) : null}
      </ul>
    </div>
  );
}

function haversine(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function soften(map: MlMap) {
  if (map.getLayer("background")) map.setPaintProperty("background", "background-color", "#F3EFE6");
  if (map.getLayer("water")) map.setPaintProperty("water", "fill-color", "#D5DFE6");
  if (map.getLayer("park")) map.setPaintProperty("park", "fill-color", "#E3E8DA");
}

function placesCollection(places: WorkPlace[]): FeatureCollection {
  return {
    type: "FeatureCollection",
    features: places.map((place) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [place.lng, place.lat] },
      properties: {
        id: place.id,
        name: place.name,
        category: place.category,
        oneLiner: place.oneLiner,
        address: place.address,
        groupSize: place.groupSize,
        bookAhead: place.bookAhead,
        bookingUrl: place.bookingUrl,
        mapUrl: place.mapUrl,
      },
    })),
  };
}

function setRings(map: MlMap, place: WorkPlace) {
  const source = map.getSource("rings") as GeoJSONSource | undefined;
  const features: Feature[] = [];
  for (const [metres, label] of [
    [1200, "15 min walk"],
    [2400, "30 min walk"],
  ] as const) {
    const ring = circle(place.lng, place.lat, metres);
    features.push({
      type: "Feature",
      properties: { role: "ring", category: place.category, label },
      geometry: { type: "Polygon", coordinates: [ring] },
    });
    features.push({
      type: "Feature",
      properties: { role: "label", category: place.category, label },
      geometry: { type: "Point", coordinates: ring[16] },
    });
  }
  source?.setData({ type: "FeatureCollection", features });
}

function clearRings(map: MlMap) {
  const source = map.getSource("rings") as GeoJSONSource | undefined;
  source?.setData(EMPTY);
}

function circle(lng: number, lat: number, metres: number): [number, number][] {
  const coords: [number, number][] = [];
  for (let i = 0; i <= 64; i += 1) {
    const [la, ln] = destination(lat, lng, metres, (i / 64) * 360);
    coords.push([ln, la]);
  }
  return coords;
}

function destination(lat: number, lng: number, metres: number, bearing: number): [number, number] {
  const radius = 6371000;
  const delta = metres / radius;
  const theta = (bearing * Math.PI) / 180;
  const phi1 = (lat * Math.PI) / 180;
  const lambda1 = (lng * Math.PI) / 180;
  const phi2 = Math.asin(Math.sin(phi1) * Math.cos(delta) + Math.cos(phi1) * Math.sin(delta) * Math.cos(theta));
  const lambda2 =
    lambda1 + Math.atan2(Math.sin(theta) * Math.sin(delta) * Math.cos(phi1), Math.cos(delta) - Math.sin(phi1) * Math.sin(phi2));
  return [(phi2 * 180) / Math.PI, (lambda2 * 180) / Math.PI];
}

function popupHtml(place: WorkPlace) {
  const cat = CATEGORIES.find((item) => item.id === place.category);
  const book = place.bookingUrl
    ? `<a href="${escapeHtml(place.bookingUrl)}" target="_blank" rel="noreferrer">Book</a>`
    : "";
  return `
    <div class="opo-ticket">
      <p class="opo-ticket-name">${escapeHtml(place.name)}</p>
      <p class="opo-ticket-tag" style="color:${cat?.color ?? "#1E4A78"}">${escapeHtml(cat?.label ?? place.category)}</p>
      ${place.curation === "bot" ? `<p class="opo-ticket-line" style="color:#8A8478;font-size:10px">Found by bot</p>` : ""}
      <p class="opo-ticket-line">${escapeHtml(place.oneLiner)}</p>
      <dl>
        ${place.groupSize ? `<div><dt>Group size</dt><dd>${escapeHtml(place.groupSize)}</dd></div>` : ""}
        ${place.bookAhead ? `<div><dt>Book ahead</dt><dd>${escapeHtml(place.bookAhead)}</dd></div>` : ""}
        <div><dt>Address</dt><dd>${escapeHtml(place.address)}</dd></div>
      </dl>
      <div class="opo-ticket-actions">
        <a href="${escapeHtml(place.mapUrl)}" target="_blank" rel="noreferrer">Directions</a>
        ${book}
        <button type="button" data-walk="${escapeHtml(place.id)}">Show walking distance</button>
      </div>
    </div>`;
}

function escapeHtml(value: string) {
  const amp = String.fromCharCode(38) + "amp;";
  const lt = String.fromCharCode(38) + "lt;";
  const gt = String.fromCharCode(38) + "gt;";
  const quot = String.fromCharCode(38) + "quot;";
  const apos = String.fromCharCode(38) + "#39;";
  return value
    .replace(/&/g, amp)
    .replace(/</g, lt)
    .replace(/>/g, gt)
    .replace(/"/g, quot)
    .replace(/'/g, apos);
}
