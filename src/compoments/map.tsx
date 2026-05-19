// src/compoments/AlgeriaMapBureaux.tsx
"use client";

import React from "react";
import Map from "./Algeriamap";
import { mapWilayas } from "../lib/wilayadata";

const tooltipHTML = (r: any) => `
  <div style="
    background:#ffffff; color:black; padding:12px 16px;
    border-radius:10px; font-family:system-ui,sans-serif;
    font-size:13px; line-height:1.5;
    box-shadow:0 8px 24px rgba(0,0,0,0.25); min-width:160px;
  ">
    <div style="
      font-weight:700; font-size:15px; color:#F39C2C;
      margin-bottom:6px; border-bottom:1px solid rgba(243,156,44,0.3);
      padding-bottom:6px;
    ">${r.wilaya}</div>
    ${r.ville ? `<div style="opacity:.75; margin-bottom:4px;">${r.ville}</div>` : ""}
    <div style="display:flex; justify-content:space-between; gap:12px;">
      <span style="opacity:.7">Bureaux</span>
      <strong>${r.count}</strong>
    </div>
  </div>
`;

const AlgeriaMap: React.FC = () => (
  <Map
    data={mapWilayas}
    color="#FFFFFF"
    stroke="#1a1f3a"
    HoverColor="#FBD08E"
    hoverStroke="#1a1f3a"
    getHoverContent={tooltipHTML}
  />
);

export default AlgeriaMap;