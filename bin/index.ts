#!/usr/bin/env node
import { spawn } from "child_process"
import path from "path"
import { fileURLToPath } from "url"
import fs from "fs"

function getBinaryPath(): string {
  const __dirname = path.dirname(fileURLToPath(import.meta.url))
  const nativeDir = path.join(__dirname, "../native")

  const platformCandidates: Record<string, string> = {
    linux: "mantastack-linux",
    darwin: "mantastack-macos",
    win32: "mantastack-windows.exe",
  }

  const platform = process.platform
  const preferred = platformCandidates[platform] ?? "mantastack-linux"
  const preferredPath = path.join(nativeDir, preferred)

  if (fs.existsSync(preferredPath)) return preferredPath

  const generic = path.join(nativeDir, "mantastack")
  if (fs.existsSync(generic)) return generic

  try {
    const files = fs.readdirSync(nativeDir)
    for (const f of files) {
      if (f.toLowerCase().includes("mantastack") || f.toLowerCase().includes("create-mantastack")) {
        return path.join(nativeDir, f)
      }
    }
  } catch (e) {
    // ignore
  }

  return preferredPath
}

function main(): void {
  const child = spawn(getBinaryPath(), process.argv.slice(2), {
    stdio: 'inherit'
  })

  child.on("exit", (code) => {
    process.exit(code ?? 0)
  })
}

main()
