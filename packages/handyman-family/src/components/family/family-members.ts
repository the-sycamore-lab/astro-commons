import { fillWording } from "@sycamore-lab/astro-i18n/server";

import type { getText } from "../../content/server";
import { listTeam } from "../../content/server";

/** team.yaml in order, with the lines both family variants print. */
export async function listFamilyMembers(
  locale: string,
  text: Awaited<ReturnType<typeof getText>>,
): Promise<FamilyMember[]> {
  return (await listTeam(locale)).map((member) => ({
    ...member.data,
    brief: fillWording(text.family.portrait, { name: member.data.name }),
    since: fillWording(text.family.since, { year: String(member.data.since) }),
    askLine:
      member.data.askAbout &&
      fillWording(text.family.askAbout, { topic: member.data.askAbout }),
  }));
}

export type FamilyMember = {
  name: string;
  relation?: string;
  role: string;
  bio: string;
  photo?: string;
  brief: string;
  since: string;
  askLine?: string;
};
