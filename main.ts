// Boost make.fun's newest posts on X — entry validator.
// Reads POSTS.json from this directory, validates the 4 quote posts,
// and prints a one-line summary per post. Node 22, stdlib only, no network.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const PLAY_CODE = "makefun-cabin-soybean-latch";
const STATUS_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

function postId(url: string): string {
  return url.split("/status/")[1];
}

const dir = dirname(fileURLToPath(import.meta.url));
const postsPath = join(dir, "POSTS.json");

let raw: string;
try {
  raw = readFileSync(postsPath, "utf8");
} catch {
  fail(`cannot read ${postsPath}`);
}

let posts: unknown;
try {
  posts = JSON.parse(raw!);
} catch {
  fail("POSTS.json is not valid JSON");
}

if (!Array.isArray(posts)) {
  fail("POSTS.json must be a JSON array");
}

if (posts.length !== 4) {
  fail(`expected exactly 4 posts, found ${posts.length}`);
}

for (let i = 0; i < posts.length; i++) {
  const post = posts[i] as Record<string, unknown>;
  const quoteUrl = post.quote_url;
  const quotedUrl = post.quoted_url;
  const text = post.text;

  if (typeof quoteUrl !== "string" || !STATUS_URL.test(quoteUrl)) {
    fail(`post ${i + 1}: quote_url is not a valid x.com status URL: ${String(quoteUrl)}`);
  }
  if (typeof quotedUrl !== "string" || !STATUS_URL.test(quotedUrl)) {
    fail(`post ${i + 1}: quoted_url is not a valid x.com status URL: ${String(quotedUrl)}`);
  }
  if (typeof text !== "string" || !text.includes("make.fun")) {
    fail(`post ${i + 1}: text must contain "make.fun"`);
  }
  if (typeof text !== "string" || !text.includes(PLAY_CODE)) {
    fail(`post ${i + 1}: text must contain the play code "${PLAY_CODE}"`);
  }

  console.log(
    `${i + 1}. quoted ${postId(quotedUrl as string)} <- quote ${postId(quoteUrl as string)}`,
  );
}
