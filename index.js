#!/usr/bin/env node

import inquirer from "inquirer";
import ora from "ora";
import { questions } from "./prompts/questions.js";
import { generateSkill } from "./core/skills.js";

(async () => {
  console.log("\nSkillGen CLI\n");

  const answers = await inquirer.prompt(questions);

  const spinner = ora("Generating skill via Copilot...").start();

  try {
    const result = await generateSkill(answers);
    spinner.succeed("Skill generated!");

    console.log("\nOutput:");
    console.log(result.path);
  } catch (err) {
    spinner.fail("Failed to generate skill");
    console.error(err);
  }
})();