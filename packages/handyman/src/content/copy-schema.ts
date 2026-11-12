import { z } from "astro/zod";

const step = z.object({ title: z.string(), body: z.string() });

/**
 * Wording that depends on the trade. Lives in src/content/copy.yaml (and
 * src/content/<locale>/copy.yaml per extra locale). Every key and group can be left out:
 * the trade-neutral wording in the library's locale packs (./packs/) fills it
 * in. The wording is used as written: company facts such as the name or city
 * are spelled out.
 */
export const copySchema = z.object({
  hero: z
    .object({
      form: z
        .object({
          title: z.string().optional(),
          requestTitle: z.string().optional(),
        })
        .optional(),
      livery: z
        .object({
          title: z.string().optional(),
        })
        .optional(),
      picker: z
        .object({
          title: z.string().optional(),
          photoAlt: z.string().optional(),
          /** Describes the shot for the hero photo placeholder until a photo is set. */
          photoBrief: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  cta: z
    .object({
      emergency: z
        .object({
          title: z.string().optional(),
          /** CtaEmergencySection's title when emergency service is off. */
          readyTitle: z.string().optional(),
          /** CtaEmergencySection's text when emergency service is off. */
          readyBody: z.string().optional(),
        })
        .optional(),
      split: z
        .object({
          emergencyBody: z.string().optional(),
          bookBody: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  /** Plural noun phrase for the people on staff, e.g. "licensed plumbers". */
  staff: z.string().optional(),
  areas: z
    .object({
      title: z.string().optional(),
    })
    .optional(),
  guarantees: z
    .object({
      intro: z.string().optional(),
      photoAlt: z.string().optional(),
      photoBrief: z.string().optional(),
    })
    .optional(),
  membership: z
    .object({
      body: z.string().optional(),
    })
    .optional(),
  process: z
    .object({
      steps: z.array(step).optional(),
    })
    .optional(),
  services: z
    .object({
      categoriesTitle: z.string().optional(),
    })
    .optional(),
});

export type Copy = z.output<typeof copySchema>;
