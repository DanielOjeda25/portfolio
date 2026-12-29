"use client";

import dynamic from "next/dynamic";

// Three.js loads after the text, so the scene never delays the page.
const VoxelField = dynamic(() => import("./voxel-field"), { ssr: false });

export function VoxelScene({ label }: { label: string }) {
  return <VoxelField label={label} />;
}
