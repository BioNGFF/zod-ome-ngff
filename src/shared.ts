import { z } from "zod";

export function to_date(seconds: number): Date {
  let date = new Date(0);
  date.setUTCSeconds(seconds);
  return date;
}

/**
 * Anatomical axis orientations, from OME-NGFF RFC-4.
 * https://ngff.openmicroscopy.org/rfc/4/index.html
 *
 * Listed in the order of the RFC's own table, so the two can be read side by side.
 */
export const ANATOMICAL_ORIENTATIONS = [
  "left-to-right",
  "right-to-left",
  "anterior-to-posterior",
  "posterior-to-anterior",
  "inferior-to-superior",
  "superior-to-inferior",
  "dorsal-to-ventral",
  "ventral-to-dorsal",
  "dorsal-to-palmar",
  "palmar-to-dorsal",
  "dorsal-to-plantar",
  "plantar-to-dorsal",
  "rostral-to-caudal",
  "caudal-to-rostral",
  "cranial-to-caudal",
  "caudal-to-cranial",
  "proximal-to-distal",
  "distal-to-proximal",
  "superficial-to-deep",
  "deep-to-superficial",
  "apical-to-basal",
  "basal-to-apical",
  "apex-to-base",
  "base-to-apex",
] as const;

export const Orientation = z.object({
  type: z.literal("anatomical"),
  value: z.enum(ANATOMICAL_ORIENTATIONS),
});
