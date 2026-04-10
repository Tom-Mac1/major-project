import fs from "fs-extra";
import path from "path";
import os from "os";

/**
 * Get next version for a given skill target
 * Stored in: ~/.skillgen/skills/<target>/vX
 */
export async function getNextVersion(target) {
  const baseDir = path.join(
    os.homedir(),
    ".skillgen",
    "skills",
    target
  );

  const exists = await fs.pathExists(baseDir);

  if (!exists) {
    await fs.ensureDir(baseDir);
    return "v1";
  }

  const folders = await fs.readdir(baseDir);

  const versions = folders
    .filter((f) => f.startsWith("v"))
    .map((v) => Number(v.replace("v", "")))
    .filter((n) => !isNaN(n));

  if (versions.length === 0) return "v1";

  const next = Math.max(...versions) + 1;

  return `v${next}`;
}

/**
 * Optional helper: list all versions for a skill
 */
export async function listVersions(target) {
  const baseDir = path.join(
    os.homedir(),
    ".skillgen",
    "skills",
    target
  );

  if (!(await fs.pathExists(baseDir))) return [];

  return (await fs.readdir(baseDir))
    .filter((f) => f.startsWith("v"))
    .sort();
}