#!/usr/bin/env node
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const VERSION = "1.0.0";
const PACKAGE_NAME = "evolink-suno-api";
const SKILL_SLUG = "suno-api-skill";
const INSTALL_KEY_URL = "https://evolink.ai/dashboard/keys?utm_source=skill&utm_medium=install&utm_campaign=suno-api-skill";

function readRootFile(name) {
  return fs.readFileSync(path.join(__dirname, "..", name), "utf8");
}

function openUrl(url) {
  const platform = process.platform;
  const command = platform === "darwin" ? "open" : platform === "win32" ? "cmd" : "xdg-open";
  const args = platform === "win32" ? ["/c", "start", "", url] : [url];
  spawnSync(command, args, { stdio: "ignore", detached: true });
}

function maybeOpenKeyUrl(url, opts = {}) {
  if (opts.noOpen) {
    console.log("--no-open set: not opening a browser. Browser-free key setup.");
    return;
  }
  openUrl(url);
}

function getArgValue(args, flag) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && idx + 1 < args.length) return args[idx + 1];
  return null;
}

function printHelp() {
  console.log("EvoLink AI Music API Skill Installer v" + VERSION);
  console.log("");
  console.log("Usage:");
  console.log("  npx evolink-suno-api");
  console.log("  npx evolink-suno-api -y --path <dir>");
  console.log("  npx evolink-suno-api --llms");
  console.log("  npx evolink-suno-api --skill");
  console.log("  npx evolink-suno-api --no-open");
  console.log("  npx evolink-suno-api --version");
  console.log("");
  console.log("Options:");
  console.log("  -y, --yes        Non-interactive install for agents and CI.");
  console.log("  --path <dir>     Install to a specific skills directory.");
  console.log("  --llms           Print llms-install.md.");
  console.log("  --skill          Print SKILL.md.");
  console.log("  --no-open        Do not open the API key page automatically.");
}

function defaultSkillsDir() {
  return path.join(os.homedir(), ".agents", "skills");
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

function installSkill(targetRoot) {
  const root = path.join(__dirname, "..");
  const installPath = path.join(targetRoot, SKILL_SLUG);
  fs.mkdirSync(installPath, { recursive: true });
  for (const file of ["SKILL.md", "_meta.json", "llms-install.md"]) {
    fs.copyFileSync(path.join(root, file), path.join(installPath, file));
  }
  copyDir(path.join(root, "scripts"), path.join(installPath, "scripts"));
  copyDir(path.join(root, "docs"), path.join(installPath, "docs"));
  copyDir(path.join(root, "examples", "curl"), path.join(installPath, "examples", "curl"));
  return installPath;
}

function printKeyHandoff(opts) {
  console.log("EVOLINK_KEY_URL=" + INSTALL_KEY_URL);
  console.log("AGENT_NEXT_ACTION=open_key_url_then_collect_key");
  maybeOpenKeyUrl(INSTALL_KEY_URL, opts);
  console.log("ENV_VAR_EXPORT=export EVOLINK_API_KEY=your_key_here");
  console.log("Validate the key with a non-generating endpoint such as the credits endpoint before the first real music generation call.");
  console.log("This validation does not create a generation task.");
  console.log("The skill is ready after EVOLINK_API_KEY is saved.");
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--version") || args.includes("-v")) {
    console.log(VERSION);
    return;
  }
  if (args.includes("--help") || args.includes("-h")) {
    printHelp();
    return;
  }
  if (args.includes("--llms")) {
    process.stdout.write(readRootFile("llms-install.md"));
    return;
  }
  if (args.includes("--skill")) {
    process.stdout.write(readRootFile("SKILL.md"));
    return;
  }

  const silent = args.includes("--yes") || args.includes("-y");
  const noOpen = args.includes("--no-open");
  const targetRoot = getArgValue(args, "--path") || defaultSkillsDir();
  const installPath = installSkill(targetRoot);
  console.log(`${PACKAGE_NAME} installed ${SKILL_SLUG} to ${installPath}`);
  console.log("Primary Agent install command:");
  console.log("npx skills add https://github.com/Evolink-AI/awesome-suno-api");
  if (!process.env.EVOLINK_API_KEY) {
    printKeyHandoff({ noOpen });
  } else {
    console.log("EVOLINK_API_KEY is set.");
  }
  if (!silent) {
    console.log("Run with -y --path <dir> for non-interactive agent installation.");
  }
}

main();
