import fs from "fs-extra";
import path from "path";
import os from "os";
import { runCopilot } from "./copilot.js";
import { getNextVersion } from "./versioning.js";

/**
 * Build and generate a "skill" artifact from user input
 */
export async function generateSkill(input) {
  const version = await getNextVersion(input.target);

  const prompt = buildPrompt(input);

  // 1. Ask Copilot (placeholder function currently)
  const generatedCode = await runCopilot(prompt);

  // 2. Prepare output structure
  const baseDir = path.join(process.cwd(), "output", "skills");
  const skillDir = path.join(baseDir, input.target, version);

  await fs.ensureDir(skillDir);

  // 3. Write main artifact
  const fileName = `${sanitizeName(input.target)}.js`;
  const filePath = path.join(skillDir, fileName);

  await fs.writeFile(filePath, generatedCode, "utf-8");

  // 4. Write metadata 
  const metadata = {
    target: input.target,
    cloud: input.cloud,
    framework: input.framework,
    summary: input.summary,
    version,
    createdAt: new Date().toISOString(),
    file: fileName
  };

  await fs.writeJson(path.join(skillDir, "metadata.json"), metadata, {
    spaces: 2
  });

  // 5. Write prompt for traceability 
  await fs.writeFile(
    path.join(skillDir, "prompt.txt"),
    prompt,
    "utf-8"
  );

  return {
    version,
    path: filePath,
    directory: skillDir
  };
}

/**
 * Build structured prompt for Copilot / agent
 */
function buildPrompt(input) {
  return `
You are an expert infrastructure and automation engineer.

Generate a production-ready "${input.target}" skill.

---

CONTEXT:
- Target: ${input.target}
- Cloud/Provider: ${input.cloud}
- Framework/Standards: ${input.framework}
- Requirement Summary: ${input.summary}

---

REQUIREMENTS:
- Follow best practices for ${input.framework}
- Ensure modular, reusable structure
- Include comments explaining key sections
- Assume this will be used in automated agent execution
- Avoid placeholders where possible
- Ensure safe defaults and idempotent behavior

---

OUTPUT:
Return only executable code.
No explanations.
`;
}

/**
 * Safe file naming
 */
function sanitizeName(name) {
  return name.replace(/[^a-z0-9-_]/gi, "-").toLowerCase();
}