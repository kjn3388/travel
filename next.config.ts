import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** 이 프로젝트 폴더 — 데스크톱에 다른 lockfile이 있어도 Turbopack이 여기를 루트로 쓰게 함 */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
