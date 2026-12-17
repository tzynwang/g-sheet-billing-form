import { execFileSync, execSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";

const { values: args } = parseArgs({
  options: {
    message: { type: "string", short: "m", default: "update" },
  },
});

const { CLASP_SCRIPT_ID, CLASP_DEPLOYMENT_ID } = process.env;
if (!CLASP_SCRIPT_ID) throw new Error("Missing CLASP_SCRIPT_ID in .env");

const claspConfig = {
  scriptId: CLASP_SCRIPT_ID,
  rootDir: ".",
  scriptExtensions: [".js", ".gs"],
  htmlExtensions: [".html"],
  jsonExtensions: [".json"],
  filePushOrder: [],
  skipSubdirectories: false,
};

writeFileSync("dist/.clasp.json", JSON.stringify(claspConfig, null, 2));

execSync("clasp push", { cwd: "dist", stdio: "inherit" });
if (CLASP_DEPLOYMENT_ID) {
  execFileSync(
    "clasp",
    ["deploy", "-i", CLASP_DEPLOYMENT_ID, "-d", args.message],
    {
      cwd: "dist",
      stdio: "inherit",
    },
  );
}
