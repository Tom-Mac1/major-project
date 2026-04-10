import crypto from "crypto";

/**
 * Mock Copilot generator
 * ------------------------------------
 * Simulates:
 * - thinking delay
 * - output
 * - AI-style structured code generation
 */
export async function runCopilot(prompt) {
  return new Promise((resolve) => {
    // simulate delay
    const delay = 600 + Math.random() * 600;

    setTimeout(() => {
      const output = generateFakeSkill(prompt);
      resolve(output);
    }, delay);
  });
}

/**
 * Temp AI generated pseudo output
 */
function generateFakeSkill(prompt) {
  const id = crypto.randomUUID();

  return `
/**
 * ==========================================
 * GENERATED SKILL (MOCK COPILOT ENGINE)
 * ID: ${id}
 * ==========================================
 *
 * This is a simulated AI-generated skill.
 * Replace mock engine with real Copilot later.
 *
 * ORIGINAL PROMPT:
 * ------------------------------------------
 * ${truncate(prompt, 400)}
 * ------------------------------------------
 */

export default async function skill() {
  console.log("🚀 Skill Execution Started");
  
  const context = {
    id: "${id}",
    status: "generated",
    timestamp: new Date().toISOString()
  };

  console.log("📦 Context:", context);

  // Simulated logic based on prompt keywords
  if (promptIncludes(prompt, "iac")) {
    console.log("⚙️ Running Infrastructure-as-Code workflow...");
  }

  if (promptIncludes(prompt, "aws")) {
    console.log("☁️ AWS provider detected");
  }

  if (promptIncludes(prompt, "pipeline")) {
    console.log("🔁 CI/CD pipeline mode enabled");
  }

  console.log("✅ Skill completed successfully");
  return context;
}
`;
}

/**
 * Helper: check keyword presence
 */
function promptIncludes(prompt, keyword) {
  return prompt.toLowerCase().includes(keyword.toLowerCase());
}

/**
 * Helper: truncate long prompt safely
 */
function truncate(str, max) {
  if (!str) return "";
  return str.length > max ? str.slice(0, max) + "..." : str;
}