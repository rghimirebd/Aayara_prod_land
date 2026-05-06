import { spawnSync } from "node:child_process";
import { stdin, exit, argv } from "node:process";

const GITHUB_LIMIT_BYTES = 100 * 1024 * 1024;
const remoteName = argv[2] ?? "";

function runGit(args, options = {}) {
  const result = spawnSync("git", args, {
    encoding: "utf8",
    ...options,
  });

  if (result.status !== 0) {
    const error = (result.stderr || result.stdout || `git ${args.join(" ")} failed`).trim();
    throw new Error(error);
  }

  return result.stdout.trimEnd();
}

function readStdin() {
  return new Promise((resolve, reject) => {
    let data = "";
    stdin.setEncoding("utf8");
    stdin.on("data", (chunk) => {
      data += chunk;
    });
    stdin.on("end", () => resolve(data));
    stdin.on("error", reject);
  });
}

function isZeroOid(value) {
  return /^0+$/.test(value);
}

function buildRanges(pushLines) {
  if (pushLines.length === 0) {
    return [["HEAD"]];
  }

  const ranges = [];

  for (const line of pushLines) {
    const [localRef, localOid, remoteRef, remoteOid] = line.trim().split(/\s+/);
    if (!localRef || !localOid || !remoteRef || !remoteOid) {
      continue;
    }

    if (isZeroOid(localOid)) {
      continue;
    }

    if (isZeroOid(remoteOid)) {
      if (remoteName) {
        ranges.push([localOid, `--not`, `--remotes=${remoteName}`]);
      } else {
        ranges.push([localOid]);
      }
      continue;
    }

    ranges.push([localOid, `^${remoteOid}`]);
  }

  return ranges;
}

function listObjects(rangeArgs) {
  const output = runGit(["rev-list", "--objects", ...rangeArgs]);
  if (!output) {
    return [];
  }

  return output
    .split(/\r?\n/)
    .map((line) => {
      const [oid, ...pathParts] = line.split(" ");
      return {
        oid,
        path: pathParts.join(" ").trim(),
      };
    })
    .filter((entry) => entry.path);
}

function inspectObject(oid) {
  const output = runGit(["cat-file", "-s", oid]);
  return Number.parseInt(output, 10);
}

function formatBytes(bytes) {
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(2)} MB`;
}

const stdinText = await readStdin();
const pushLines = stdinText
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean);

const ranges = buildRanges(pushLines);
const seen = new Set();
const offenders = [];

for (const rangeArgs of ranges) {
  const objects = listObjects(rangeArgs);
  for (const entry of objects) {
    if (seen.has(entry.oid)) {
      continue;
    }
    seen.add(entry.oid);

    const size = inspectObject(entry.oid);
    if (size > GITHUB_LIMIT_BYTES) {
      offenders.push({
        path: entry.path,
        size,
      });
    }
  }
}

if (offenders.length > 0) {
  console.error("Push blocked: one or more files exceed GitHub's 100 MB limit.");
  for (const offender of offenders.sort((a, b) => b.size - a.size)) {
    console.error(`- ${offender.path} (${formatBytes(offender.size)})`);
  }
  console.error("Move these files out of Git, reduce their size, or store them with Git LFS before pushing.");
  exit(1);
}

if (pushLines.length === 0) {
  console.log("Checked HEAD for oversized files.");
} else {
  console.log("Checked outgoing commits for GitHub file-size limits.");
}
