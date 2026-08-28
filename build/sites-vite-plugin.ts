import { existsSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { Plugin } from "vite";

export function sites(): Plugin {
  return {
    name: "local-sites-metadata",
    apply: "build",
    closeBundle() {
      const source = join(process.cwd(), ".openai", "hosting.json");
      const target = join(process.cwd(), "dist", ".openai", "hosting.json");

      if (!existsSync(source)) {
        return;
      }

      mkdirSync(dirname(target), { recursive: true });
      copyFileSync(source, target);
    },
  };
}
