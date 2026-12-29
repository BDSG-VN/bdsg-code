import type { SVGProps } from "react";

// BDSG's own supplied corporate emblem. Component name retained for source compatibility.
export function T3Wordmark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 277.1 240" xmlns="http://www.w3.org/2000/svg">
      <path d="M138.54 0 114.84 41.05 229.71 240 277.1 240Z" fill="#F5821F" />
      <path d="M102.50 62.47 0 240 47.39 240 126.19 103.52Z" fill="#5BBA46" />
      <path d="M147.27 140.03 89.55 240 136.95 240 170.96 181.08Z" fill="#0055B8" />
    </svg>
  );
}
