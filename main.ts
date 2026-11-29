import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const URL_PATTERN = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function main(): void {
  const dir = dirname(fileURLToPath(import.meta.url));
  const path = join(dir, "POSTS.json");

  let raw: string;
  try {
    raw = readFileSync(path, "utf-8");
  } catch {
    fail(`could not read POSTS.json at ${path}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw!);
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  if (typeof data !== "object" || data === null || !("posts" in data)) {
    fail('POSTS.json must be an object with a "posts" array');
  }

  const posts = (data as { posts: unknown }).posts;

  if (!Array.isArray(posts)) {
    fail('"posts" must be an array');
  }

  if (posts.length !== 4) {
    fail(`expected exactly 4 posts, got ${posts.length}`);
  }

  for (let i = 0; i < posts.length; i++) {
    const url = posts[i];
    const n = i + 1;

    if (typeof url !== "string" || !URL_PATTERN.test(url)) {
      fail(`post ${n}: not a valid X status URL`);
    }

    const postId = url.split("/status/")[1];
    console.log(`${n}. ${url} (post_id: ${postId})`);
  }
}

main();
