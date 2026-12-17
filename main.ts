/*
 * Sofa Fluff Denial: Pairwise Image Judge
 *
 * Composition: a golden retriever sits squarely in the middle of a
 * living-room sofa whose cushion has burst open, with white stuffing
 * scattered across the seat, the floor, and the dog's own fur.
 *
 * The humour is in the performance: ears soft, eyes wide, head held
 * perfectly still, the dog stares at the camera with the expression of
 * an innocent bystander who merely happened to be nearby when the
 * furniture exploded entirely on its own.
 *
 * Every tuft of fluff is evidence, and the suspect is sitting in the
 * middle of it, pleading not guilty without saying a word — the
 * classic denial, delivered with maximum eye contact.
 */

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "sofa.jpg");
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outputDirectory, "entry.png");

mkdirSync(outputDirectory, { recursive: true });
copyFileSync(source, destination);

const originalBytes = readFileSync(source);
const copiedBytes = readFileSync(destination);

if (copiedBytes.length !== originalBytes.length) {
  throw new Error(
    `Byte mismatch: source has ${originalBytes.length} bytes, copy has ${copiedBytes.length} bytes.`,
  );
}

if (copiedBytes.length > 1048576) {
  throw new Error(
    `Entry is too large: ${copiedBytes.length} bytes exceeds the 1048576 byte limit.`,
  );
}

console.log(
  `Wrote ${destination} (${copiedBytes.length} bytes): a golden retriever sitting in exploded sofa fluff, denying everything.`,
);
