import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

async function main() {
  const repository = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const contents = await readFile(join(repository, 'POSTS.json'));
  await mkdir(destination, { recursive: true });
  await writeFile(join(destination, 'POSTS.json'), contents);
}

main().catch((error) => {
  console.error('Unable to copy POSTS.json:', error.message);
  process.exitCode = 1;
});
