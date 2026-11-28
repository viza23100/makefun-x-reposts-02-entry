import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

function validate(contents) {
  let value;
  try {
    value = JSON.parse(contents.toString('utf8'));
  } catch {
    throw new Error('POSTS.json must contain valid JSON');
  }
  if (
    value === null || typeof value !== 'object' || Array.isArray(value) ||
    !Array.isArray(value.posts) ||
    !value.posts.every((post) =>
      typeof post === 'string' &&
      /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/.test(post)
    )
  ) {
    throw new Error('POSTS.json must be an object with a posts array of strings matching https://x.com/<handle>/status/<digits>');
  }
}

async function main() {
  const repository = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const contents = await readFile(join(repository, 'POSTS.json'));
  validate(contents);
  await mkdir(destination, { recursive: true });
  await writeFile(join(destination, 'POSTS.json'), contents);
}

main().catch((error) => {
  console.error('Unable to copy POSTS.json:', error.message);
  process.exitCode = 1;
});
