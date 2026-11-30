import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone: necesario para que los paquetes nativos externos (postgres,
  // ioredis) se empaqueten correctamente en producción con Turbopack, y para
  // desplegar en Docker sin copiar todo node_modules (ver apps/web/Dockerfile).
  output: "standalone",
  // Raíz real del monorepo (pnpm workspace), para que el output tracing de
  // Next encuentre correctamente el lockfile y los paquetes hermanos.
  outputFileTracingRoot: path.resolve(process.cwd(), "../.."),
  // Los paquetes del monorepo se publican como TypeScript fuente.
  transpilePackages: ["@octopus/db", "@octopus/telemetry", "@octopus/ingest-core"],
  serverExternalPackages: ["ioredis", "postgres"],
};

export default nextConfig;
