"use client";

import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { mainnet, arbitrum, optimism, polygon, base } from "wagmi/chains";

export const config = getDefaultConfig({
  appName: "Washh",
  projectId: process.env.NEXT_PUBLIC_WC_PROJECT_ID || "00000000000000000000000000000000",
  chains: [mainnet, arbitrum, optimism, polygon, base],
  ssr: true
});
