"use client";

import { useEffect, useState } from "react";

const DATA_URL =
  "https://cdn.jsdelivr.net/gh/supermx1/nigerian-banks-api@main/data.json";
const LOGO_BASE =
  "https://cdn.jsdelivr.net/gh/supermx1/nigerian-banks-api@main/";

type LogoMap = Record<string, string>; // bank code -> logo url

// Fetched once per page load and shared
let cache: LogoMap | null = null;
let inflight: Promise<LogoMap> | null = null;

const loadLogos = (): Promise<LogoMap> => {
  if (cache) return Promise.resolve(cache);

  inflight ??= fetch(DATA_URL)
    .then((res) => {
      if (!res.ok) throw new Error("Failed to load bank logos");
      return res.json() as Promise<unknown>;
    })
    .then((raw) => {
      const map: LogoMap = {};
      if (Array.isArray(raw)) {
        for (const item of raw) {
          if (typeof item !== "object" || item === null) continue;
          const { code, logo } = item as { code?: unknown; logo?: unknown };
          if (typeof code === "string" && typeof logo === "string" && logo) {
            map[code] = `${LOGO_BASE}${logo.replace(/^\.?\//, "")}`;
          }
        }
      }
      cache = map;
      return map;
    })
    .finally(() => {
      inflight = null;
    });

  return inflight;
};

/**
 * Optional extra: logos for banks that have one. If this fails or a bank has
 * no logo, the picker simply shows the bank's first letter instead.
 */
export function useBankLogos(): LogoMap {
  const [logos, setLogos] = useState<LogoMap>({});

  useEffect(() => {
    let active = true;

    loadLogos()
      .then((map) => {
        if (active) setLogos(map);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  return logos;
}