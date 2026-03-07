"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronLeft,
  MapPin,
  ArrowUp,
  RotateCcw,
  Play,
  Pause,
  Sun,
  Moon,
} from "lucide-react";
import { trekRoutes, type TrekWaypoint } from "@/lib/trek-routes";

/* ------------------------------------------------------------------ */
/*  Tile layer URLs                                                    */
/* ------------------------------------------------------------------ */

const TILES = {
  dark: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  light: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
};

type MapTheme = "dark" | "light";

/* ------------------------------------------------------------------ */
/*  Dynamic Leaflet loader (SSR-safe)                                  */
/* ------------------------------------------------------------------ */

function useLeaflet(
  containerRef: React.RefObject<HTMLDivElement | null>,
  center: [number, number],
  zoom: number
) {
  const mapRef = useRef<L.Map | null>(null);
  const tileRef = useRef<L.TileLayer | null>(null);
  const [leaflet, setLeaflet] = useState<typeof import("leaflet") | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    let cancelled = false;

    (async () => {
      const L = await import("leaflet");

      if (!document.getElementById("leaflet-css")) {
        const link = document.createElement("link");
        link.id = "leaflet-css";
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(link);
      }

      if (cancelled || !containerRef.current) return;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }

      const map = L.map(containerRef.current, {
        center,
        zoom,
        zoomControl: false,
        attributionControl: false,
      });

      // Start with dark tiles
      const tile = L.tileLayer(TILES.dark, {
        maxZoom: 19,
        subdomains: "abcd",
      }).addTo(map);
      tileRef.current = tile;

      L.control.zoom({ position: "bottomright" }).addTo(map);
      L.control
        .attribution({ position: "bottomleft" })
        .addAttribution(
          '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
        )
        .addTo(map);

      mapRef.current = map;
      setLeaflet(L);
    })();

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [containerRef, center, zoom]);

  const swapTiles = useCallback(
    (theme: MapTheme) => {
      const map = mapRef.current;
      if (!map || !tileRef.current) return;
      tileRef.current.remove();
      const L = leaflet;
      if (!L) return;
      tileRef.current = L.tileLayer(TILES[theme], {
        maxZoom: 19,
        subdomains: "abcd",
      }).addTo(map);
    },
    [leaflet]
  );

  return { map: mapRef.current, L: leaflet, swapTiles };
}

/* ------------------------------------------------------------------ */
/*  Custom marker SVG                                                  */
/* ------------------------------------------------------------------ */

function createWaypointIcon(
  L: typeof import("leaflet"),
  isActive: boolean,
  isCompleted: boolean,
  isDark: boolean
) {
  const size = isActive ? 18 : 12;
  const color = isActive ? "#c8a455" : isCompleted ? "#059669" : isDark ? "#475569" : "#94a3b8";
  const strokeColor = isDark ? "white" : "#0f172a";
  const glow = isActive
    ? `<circle cx="${size}" cy="${size}" r="${size}" fill="${color}" opacity="0.3"/>`
    : "";

  return L.divIcon({
    html: `<svg width="${size * 2}" height="${size * 2}" viewBox="0 0 ${size * 2} ${size * 2}">
      ${glow}
      <circle cx="${size}" cy="${size}" r="${isActive ? 7 : 5}" fill="${color}" stroke="${strokeColor}" stroke-width="2"/>
    </svg>`,
    className: "trek-waypoint-icon",
    iconSize: [size * 2, size * 2],
    iconAnchor: [size, size],
  });
}

function createStartEndIcon(L: typeof import("leaflet"), isStart: boolean) {
  const color = isStart ? "#059669" : "#c8a455";
  const label = isStart ? "S" : "E";
  return L.divIcon({
    html: `<div style="
      width: 28px; height: 28px; border-radius: 50%;
      background: ${color}; color: white; font-weight: 700;
      display: flex; align-items: center; justify-content: center;
      font-size: 12px; font-family: 'DM Sans', sans-serif;
      border: 2px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.4);
    ">${label}</div>`,
    className: "trek-start-end-icon",
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

/* ------------------------------------------------------------------ */
/*  Altitude chart mini component                                      */
/* ------------------------------------------------------------------ */

function AltitudeProfile({
  waypoints,
  currentDay,
  isDark,
}: {
  waypoints: TrekWaypoint[];
  currentDay: number;
  isDark: boolean;
}) {
  const maxAlt = Math.max(...waypoints.map((w) => w.altitude));
  const minAlt = Math.min(...waypoints.map((w) => w.altitude));
  const range = maxAlt - minAlt || 1;

  const width = 100;
  const height = 40;
  const padding = 2;

  const points = waypoints.map((w, i) => {
    const x = padding + (i / (waypoints.length - 1)) * (width - padding * 2);
    const y = height - padding - ((w.altitude - minAlt) / range) * (height - padding * 2);
    return { x, y, altitude: w.altitude };
  });

  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const fillD = `${pathD} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  const completedPoints = points.slice(0, currentDay);
  const completedD = completedPoints
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const bgStroke = isDark ? "#475569" : "#cbd5e1";
  const dotStroke = isDark ? "white" : "#0f172a";

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full" preserveAspectRatio="none">
      <path d={fillD} fill="url(#altGrad)" opacity="0.15" />
      <path d={pathD} fill="none" stroke={bgStroke} strokeWidth="1" opacity="0.4" />
      {completedD && (
        <path d={completedD} fill="none" stroke="#c8a455" strokeWidth="1.5" strokeLinecap="round" />
      )}
      {currentDay > 0 && currentDay <= points.length && (
        <circle
          cx={points[currentDay - 1].x}
          cy={points[currentDay - 1].y}
          r="2.5"
          fill="#c8a455"
          stroke={dotStroke}
          strokeWidth="0.8"
        />
      )}
      <defs>
        <linearGradient id="altGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c8a455" />
          <stop offset="100%" stopColor="#c8a455" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Main TrekMap component                                             */
/* ------------------------------------------------------------------ */

export default function TrekMap({ slug }: { slug: string }) {
  const route = trekRoutes[slug];
  const containerRef = useRef<HTMLDivElement>(null);
  const { map, L, swapTiles } = useLeaflet(
    containerRef,
    route?.center || [28.0, 85.5],
    route?.zoom || 10
  );

  const [currentDay, setCurrentDay] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [mapTheme, setMapTheme] = useState<MapTheme>("dark");
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const layersRef = useRef<{
    polylines: L.Polyline[];
    markers: L.Marker[];
  }>({ polylines: [], markers: [] });

  const waypoints = route?.waypoints || [];
  const totalDays = waypoints.length;
  const isDark = mapTheme === "dark";

  const clearLayers = useCallback(() => {
    const layers = layersRef.current;
    layers.polylines.forEach((p) => p.remove());
    layers.markers.forEach((m) => m.remove());
    layers.polylines = [];
    layers.markers = [];
  }, []);

  // Toggle theme
  const toggleTheme = useCallback(() => {
    const next = mapTheme === "dark" ? "light" : "dark";
    setMapTheme(next);
    swapTiles(next);
  }, [mapTheme, swapTiles]);

  // Draw route up to currentDay
  useEffect(() => {
    if (!map || !L || !route || currentDay === 0) {
      if (map && L) clearLayers();
      return;
    }

    clearLayers();
    const layers = layersRef.current;

    for (let i = 0; i < Math.min(currentDay, totalDays); i++) {
      const wp = waypoints[i];
      const isActive = i === currentDay - 1;
      const isCompleted = i < currentDay - 1;

      const marker = L.marker([wp.lat, wp.lng], {
        icon:
          i === 0
            ? createStartEndIcon(L, true)
            : i === totalDays - 1 && currentDay === totalDays
            ? createStartEndIcon(L, false)
            : createWaypointIcon(L, isActive, isCompleted, isDark),
      }).addTo(map);

      marker.bindTooltip(
        `<div style="font-family:'DM Sans',sans-serif;font-size:12px;padding:2px 4px;">
          <strong>Day ${wp.day}</strong><br/>
          ${wp.name}<br/>
          <span style="color:#c8a455">${wp.altitude.toLocaleString()}m</span>
        </div>`,
        {
          direction: "top",
          offset: [0, -10],
          className: isDark ? "trek-tooltip-dark" : "trek-tooltip-light",
        }
      );

      layers.markers.push(marker);

      if (i > 0) {
        const prev = waypoints[i - 1];
        const segmentColor = isActive ? "#c8a455" : "#059669";
        const polyline = L.polyline(
          [
            [prev.lat, prev.lng],
            [wp.lat, wp.lng],
          ],
          {
            color: segmentColor,
            weight: isActive ? 4 : 3,
            opacity: isActive ? 1 : 0.7,
            dashArray: isActive ? "8, 6" : undefined,
            className: isActive ? "trek-active-segment" : "",
          }
        ).addTo(map);
        layers.polylines.push(polyline);
      }
    }

    const currentWp = waypoints[currentDay - 1];
    if (currentWp) {
      map.flyTo([currentWp.lat, currentWp.lng], Math.max(map.getZoom(), route.zoom), {
        duration: 0.8,
      });
    }
  }, [map, L, currentDay, route, waypoints, totalDays, clearLayers, isDark]);

  // Auto-play
  useEffect(() => {
    if (autoPlaying) {
      autoPlayRef.current = setInterval(() => {
        setCurrentDay((prev) => {
          if (prev >= totalDays) {
            setAutoPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1500);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [autoPlaying, totalDays]);

  const goNext = () => {
    if (currentDay < totalDays) setCurrentDay((d) => d + 1);
  };

  const goPrev = () => {
    if (currentDay > 0) setCurrentDay((d) => d - 1);
  };

  const reset = () => {
    setCurrentDay(0);
    setAutoPlaying(false);
    if (map && route) {
      map.flyTo(route.center, route.zoom, { duration: 0.5 });
    }
  };

  const toggleAutoPlay = () => {
    if (currentDay >= totalDays) {
      setCurrentDay(0);
      setAutoPlaying(true);
    } else {
      setAutoPlaying(!autoPlaying);
    }
  };

  if (!route) return null;

  const currentWaypoint = currentDay > 0 ? waypoints[currentDay - 1] : null;

  /* ---- theme-dependent classes ---- */
  const wrapCls = isDark
    ? "border-white/5 bg-navy-900"
    : "border-navy-200 bg-white";
  const headerBorder = isDark ? "border-white/5" : "border-navy-100";
  const headerTitle = isDark ? "text-white" : "text-navy-900";
  const headerSub = isDark ? "text-navy-400" : "text-navy-500";
  const btnBg = isDark
    ? "bg-navy-800 text-navy-300 hover:bg-navy-700 hover:text-gold-500"
    : "bg-navy-100 text-navy-500 hover:bg-navy-200 hover:text-gold-600";
  const overlayBg = isDark
    ? "border-white/10 bg-navy-900/90 backdrop-blur-md"
    : "border-navy-200 bg-white/90 backdrop-blur-md shadow-md";
  const overlayName = isDark ? "text-white" : "text-navy-900";
  const overlayAlt = isDark ? "text-navy-400" : "text-navy-500";
  const progressBg = isDark ? "bg-navy-800/80" : "bg-navy-200/80";
  const controlBorder = isDark ? "border-white/5" : "border-navy-100";
  const dayText = isDark ? "text-navy-300" : "text-navy-600";
  const dayHint = isDark ? "text-navy-500" : "text-navy-400";
  const prevBtn = isDark
    ? "border-navy-700 bg-navy-800 text-navy-300 hover:border-gold-500/50 hover:text-gold-500"
    : "border-navy-200 bg-white text-navy-500 hover:border-gold-500/50 hover:text-gold-600";

  return (
    <div
      className={`overflow-hidden rounded-2xl border shadow-xl transition-colors duration-300 ${wrapCls}`}
    >
      {/* Header */}
      <div className={`flex items-center justify-between border-b px-5 py-3 ${headerBorder}`}>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-500/10">
            <MapPin size={16} className="text-gold-500" />
          </div>
          <div>
            <h3 className={`text-sm font-bold ${headerTitle}`}>Trek Route Map</h3>
            <p className={`text-xs ${headerSub}`}>
              {totalDays} waypoints &middot; Interactive path
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors ${btnBg}`}
            title={isDark ? "Switch to light map" : "Switch to dark map"}
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <button
            onClick={toggleAutoPlay}
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors ${btnBg}`}
            title={autoPlaying ? "Pause" : "Auto-play"}
          >
            {autoPlaying ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button
            onClick={reset}
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors ${btnBg}`}
            title="Reset"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Map */}
      <div className="relative">
        <div ref={containerRef} className="h-[400px] w-full" />

        {/* Day info overlay */}
        <AnimatePresence mode="wait">
          {currentWaypoint && (
            <motion.div
              key={`${currentDay}-${mapTheme}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className={`absolute left-4 top-4 z-[1000] max-w-[220px] rounded-xl border p-3 shadow-lg ${overlayBg}`}
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold-500 text-xs font-bold text-navy-900">
                  {currentWaypoint.day}
                </span>
                <div>
                  <p className={`text-xs font-semibold ${overlayName}`}>
                    {currentWaypoint.name}
                  </p>
                  <div className={`flex items-center gap-1 text-[10px] ${overlayAlt}`}>
                    <ArrowUp size={10} className="text-gold-500" />
                    {currentWaypoint.altitude.toLocaleString()}m
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress bar */}
        <div className={`absolute bottom-0 left-0 right-0 z-[1000] h-1 ${progressBg}`}>
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-500 to-gold-500"
            initial={{ width: "0%" }}
            animate={{ width: `${(currentDay / totalDays) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className={`border-t px-5 py-3 ${controlBorder}`}>
        {/* Altitude profile */}
        <div className="mb-3 h-10 w-full">
          <AltitudeProfile waypoints={waypoints} currentDay={currentDay} isDark={isDark} />
        </div>

        <div className="flex items-center justify-between">
          <div className={`text-sm ${dayText}`}>
            {currentDay === 0 ? (
              <span className={dayHint}>Press play or next to begin</span>
            ) : (
              <>
                Day <span className="font-bold text-gold-500">{currentDay}</span> of {totalDays}
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={goPrev}
              disabled={currentDay === 0}
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-all disabled:cursor-not-allowed disabled:opacity-30 ${prevBtn}`}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={goNext}
              disabled={currentDay >= totalDays}
              className="flex h-9 items-center gap-1 rounded-full bg-gold-500 px-4 text-sm font-semibold text-navy-900 shadow-lg shadow-gold-500/20 transition-all hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-30"
            >
              {currentDay === 0 ? "Start" : "Next Day"} <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Custom CSS for Leaflet — dark & light tooltip variants + zoom controls */}
      <style jsx global>{`
        .trek-waypoint-icon,
        .trek-start-end-icon {
          background: transparent !important;
          border: none !important;
        }

        /* Dark tooltip */
        .trek-tooltip-dark {
          background: #0f172a !important;
          color: white !important;
          border: 1px solid rgba(200, 164, 85, 0.3) !important;
          border-radius: 8px !important;
          padding: 4px 8px !important;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4) !important;
          font-family: "DM Sans", sans-serif !important;
        }
        .trek-tooltip-dark::before {
          border-top-color: #0f172a !important;
        }

        /* Light tooltip */
        .trek-tooltip-light {
          background: white !important;
          color: #0f172a !important;
          border: 1px solid #e2e8f0 !important;
          border-radius: 8px !important;
          padding: 4px 8px !important;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12) !important;
          font-family: "DM Sans", sans-serif !important;
        }
        .trek-tooltip-light::before {
          border-top-color: white !important;
        }

        .trek-active-segment {
          animation: dash-flow 1s linear infinite;
        }
        @keyframes dash-flow {
          to {
            stroke-dashoffset: -14;
          }
        }

        /* Zoom controls adapt to theme via data attribute */
        .leaflet-control-zoom a {
          background: #1e293b !important;
          color: #c8a455 !important;
          border-color: rgba(255, 255, 255, 0.05) !important;
          transition: background 0.2s;
        }
        .leaflet-control-zoom a:hover {
          background: #334155 !important;
        }
      `}</style>
    </div>
  );
}
