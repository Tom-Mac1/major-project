export const questions = [
  {
    type: "list",
    name: "target",
    message: "What is the target?",
    choices: ["iac", "pipeline", "application", "other"]
  },
  {
    type: "input",
    name: "cloud",
    message: "Cloud/provider?"
  },
  {
    type: "input",
    name: "summary",
    message: "What should this skill do?"
  },
  {
    type: "list",
    name: "framework",
    message: "Framework/standard?",
    choices: ["terraform", "pulumi", "bicep", "custom"]
  }
];
