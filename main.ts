import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const PLAY_CODE = "makefun-cabin-soybean-latch";
const URL_PATTERN = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

interface Post {
  quote_url: string;
  quoted_url: string;
  text: string;
}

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

  let posts: unknown;
  try {
    posts = JSON.parse(raw!);
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  if (!Array.isArray(posts)) {
    fail("POSTS.json must be an array");
  }

  if (posts.length !== 4) {
    fail(`expected exactly 4 posts, got ${posts.length}`);
  }

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i] as Partial<Post>;
    const n = i + 1;

    if (typeof post.quote_url !== "string" || !URL_PATTERN.test(post.quote_url)) {
      fail(`post ${n}: quote_url is not a valid X status URL`);
    }
    if (typeof post.quoted_url !== "string" || !URL_PATTERN.test(post.quoted_url)) {
      fail(`post ${n}: quoted_url is not a valid X status URL`);
    }
    if (typeof post.text !== "string" || post.text.length === 0) {
      fail(`post ${n}: text is missing or empty`);
    }
    if (!post.text.includes("make.fun")) {
      fail(`post ${n}: text must contain 'make.fun'`);
    }
    if (!post.text.includes(PLAY_CODE)) {
      fail(`post ${n}: text must contain play code '${PLAY_CODE}'`);
    }

    const quotedId = post.quoted_url.split("/status/")[1];

    console.log(`${n}. ${post.text} — ${post.quote_url} (quoted_id: ${quotedId}, quoting ${post.quoted_url})`);
  }
}

main();
