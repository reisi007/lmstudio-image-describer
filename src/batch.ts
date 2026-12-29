/** Run an image batch serially and return only the files which failed. */
export async function runBatch<T>(files: readonly T[], processFile: (file: T) => Promise<void>): Promise<T[]> {
  const failed: T[] = [];
  for (const file of files) {
    try {
      await processFile(file);
    } catch {
      failed.push(file);
    }
  }
  return failed;
}
