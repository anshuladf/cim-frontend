// Explanatory copy for each dashboard section's "Show learning" panel.
// `what` may depend on the selected metric, so it is a function.

import { COMP_METRIC_LABELS, MIX_DEFINITIONS, METRIC_WORDS } from "./dashboard.constants";
import type { BoostMetric, BrandMetric, MixKey, MixMetric } from "../types/dashboard.types";

export interface LearningCopy {
  what: string;
  tips: readonly string[];
}

export const SCORE_LEARNING: LearningCopy = {
  what: "One score per brand out of 100: an equal blend of share of posts, share of views, share of engagements and ER%, each scaled so the best brand shown is 100.",
  tips: [
    "The score shows overall competitive strength in one number; the four bars show what drives it.",
    "The highlighted input is your weakest one compared with the best brand. Improving it lifts the score most.",
    "Click a card to open that brand’s creators.",
  ],
};

export const movedLearning = (metric: BrandMetric): LearningCopy => ({
  what: `Month-by-month ${METRIC_WORDS[metric]} for every brand shown over the last 12 months. The last month is partial.`,
  tips: [
    "Look for lines that cross: that is where one brand overtook another.",
    "A steady climb is a sustained push; a single spike is usually a launch or campaign.",
    "Compare the shape of your line with the leader’s to see whether a gap is opening or closing.",
  ],
});

export const mixLearning = (key: MixKey, metric: MixMetric): LearningCopy => {
  const def = MIX_DEFINITIONS[key];
  return {
    what: `Bars show each brand’s ${(COMP_METRIC_LABELS[metric] || "Posts").toLowerCase()} in every ${def.word}. The green line (right axis) is the average ER% of the brands shown in that ${def.word}, weighted by posts.`,
    tips: [
      "Tall bars under a low point of the green line mean heavy investment where audiences engage less.",
      "A high point of the line over short bars is an opportunity: audiences respond well but brands post little there.",
      `${mixClickHint(key)}.`,
    ],
  };
};

export const mixClickHint = (key: MixKey) =>
  key === "formats" ? "Click a bar to see its posts" : "Click a bar to see its creators";

export const boostLearning = (metric: BoostMetric): LearningCopy => ({
  what: `For each brand, the share of ${metric} that comes from boosted posts (posts promoted with paid amplification), and the ER% of boosted vs non-boosted posts.`,
  tips: [
    "A small boosted share that brings a large share of views means paid reach is doing heavy lifting.",
    "If boosted ER% is far below non-boosted, the paid reach is not converting into engagement.",
    "Use this to decide which posts deserve a boost: the ones that already perform organically.",
  ],
});

export const SHARED_LEARNING: LearningCopy = {
  what: "How many creators each brand shares with the brand picked in “Seen from”, and how many work only with that brand.",
  tips: [
    "High overlap means the same creators speak for several brands, which can dilute your message.",
    "Exclusive creators set you apart. Protect those relationships.",
    "Overlap with a rival also shows creators already proven in your category who could be approached next.",
  ],
};

export const HASHTAG_LEARNING: LearningCopy = {
  what: "The hashtags creators used most across the brands shown; each bar is split by brand.",
  tips: [
    "Rising tags show where the conversation is heading; get in early while they are still growing.",
    "Compare ER% across tags: a high-ER tag with modest volume is an easy win for briefs.",
    "The brand circles show who already uses each tag; an amber note flags tags your primary brand has not used yet.",
  ],
};
