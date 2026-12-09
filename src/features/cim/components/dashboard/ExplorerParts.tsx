"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import clsx from "clsx";
import { Check, ChevronDown, ChevronLeft, Eye, Play, Plus, X } from "lucide-react";
import { PlatformIcon } from "@/components/icons";
import { TIER_TONE } from "../../constants/dashboard.constants";
import type { CreatorTier } from "../../types/dashboard.types";
import type { CreatorCardModel, FilterChip, PostCardModel } from "../../utils/dashboard/explorer";
import { brandColorVars } from "./BrandMark";
import styles from "./explorer.module.scss";

export { styles as explorerStyles };

const tierVars = (tier: CreatorTier) =>
  ({ "--tier-bg": TIER_TONE[tier][0], "--tier-ink": TIER_TONE[tier][1] }) as CSSProperties;

/** "From Category mix: [Brand: Lakme ×] [Tier: Micro ×]   Clear filters" */
export function DrillBanner({
  source,
  chips,
  onBack,
  onRemove,
  onClear,
}: {
  source: string;
  chips: FilterChip[];
  onBack: () => void;
  onRemove: (chip: FilterChip) => void;
  onClear: () => void;
}) {
  return (
    <div className={styles.banner}>
      <button type="button" className={styles.back} onClick={onBack}>
        <ChevronLeft size={14} strokeWidth={2} />
        Back to chart
      </button>
      <span className={styles.source}>{source}</span>
      {chips.map((c) => (
        <span key={c.kind} className={styles.chip}>
          <span className={styles.chipKind}>{c.kind}:</span>
          <span className={styles.chipValue}>{c.value}</span>
          <button type="button" aria-label={`Remove ${c.kind} filter`} className={styles.chipRemove} onClick={() => onRemove(c)}>
            <X size={11} strokeWidth={2.6} />
          </button>
        </span>
      ))}
      <button type="button" className={styles.clear} onClick={onClear}>
        Clear filters
      </button>
    </div>
  );
}

export function ResultsHeader({ title, note, sortLabel, filter }: { title: string; note: string; sortLabel: string; filter: ReactNode }) {
  return (
    <div className={styles.resultsHeader}>
      <div className={styles.resultsTitles}>
        <h2 className={styles.resultsTitle}>{title}</h2>
        <p className={styles.resultsNote}>{note}</p>
      </div>
      <div className={styles.resultsTools}>
        {filter}
        <div className={styles.sort}>
          Sort: {sortLabel}
          <ChevronDown size={13} strokeWidth={1.9} />
        </div>
      </div>
    </div>
  );
}

function Platform({ platform, size }: { platform: "ig" | "yt"; size: "md" | "sm" }) {
  if (platform === "yt") return <PlatformIcon platform="youtube" width={size === "md" ? 22 : 15} height={size === "md" ? 16 : 11} />;
  return <PlatformIcon platform="instagram" width={size === "md" ? 20 : 14} />;
}

export function CreatorCard({ model }: { model: CreatorCardModel }) {
  const { creator: c, brand, avatar, stats } = model;
  return (
    <article className={clsx(styles.card, styles.creator)} style={brandColorVars(brand)} aria-label={c.handle}>
      <div className={styles.creatorTop}>
        <span className={clsx(styles.tier, styles.creatorTier)} style={tierVars(c.tier)}>
          {c.tier}
        </span>
        <span className={styles.platform}>
          <Platform platform={c.platform} size="md" />
        </span>
      </div>
      <div className={styles.creatorIdentity}>
        <span className={clsx(styles.avatar, styles.creatorAvatar)}>
          <Image src={avatar} alt="" fill sizes="76px" />
        </span>
        <div className={styles.handleRow}>
          <span className={styles.handle}>{c.handle}</span>
          {c.verified && (
            <span className={styles.verified} aria-label="Verified">
              <Check size={9} strokeWidth={3.4} />
            </span>
          )}
        </div>
        <span className={styles.creatorName}>{c.name}</span>
      </div>
      <div className={styles.stats}>
        {stats.map((s) => (
          <div key={s.label} className={styles.stat}>
            <span className={styles.statLabel}>{s.label}</span>
            <span
              className={clsx(
                s.kind === "posts" && styles.statPosts,
                s.kind === "number" && styles.statNumber,
                s.kind === "brand" && styles.statBrand,
              )}
            >
              {s.value}
            </span>
          </div>
        ))}
      </div>
      <div className={styles.creatorActions}>
        <button type="button" className={clsx(styles.cardAction, styles.actionSecondary)}>
          <Plus size={13} strokeWidth={2.4} />
          List
        </button>
        <button type="button" className={clsx(styles.cardAction, styles.actionPrimary)}>
          <Eye size={14} strokeWidth={1.8} />
          Analyze
        </button>
      </div>
    </article>
  );
}

export function PostCard({ model }: { model: PostCardModel }) {
  const { post: p, creator: c, brand, avatar, image, isVideo, duration, metrics } = model;
  return (
    <article className={clsx(styles.card, styles.post)} style={brandColorVars(brand)} aria-label={`${c.handle}, ${p.date}`}>
      <div className={styles.postHeader}>
        <span className={clsx(styles.avatar, styles.postAvatar)}>
          <Image src={avatar} alt="" fill sizes="34px" />
        </span>
        <div className={styles.postWho}>
          <div className={styles.postHandleRow}>
            <span className={styles.postHandle}>{c.handle}</span>
            <span className={clsx(styles.tier, styles.postTier)} style={tierVars(c.tier)}>
              {c.tier}
            </span>
          </div>
          <span className={styles.postName}>{c.name}</span>
        </div>
      </div>
      <div className={styles.media}>
        <Image src={image} alt="" fill sizes="(min-width: 1440px) 340px, 25vw" />
        <span className={clsx(styles.mediaBadge, styles.format)}>{p.format}</span>
        <span className={styles.mediaTopRight}>
          <span className={clsx(styles.mediaBadge, styles.overlayBadge)}>{brand.name}</span>
          <span className={styles.platformBox}>
            <Platform platform={c.platform} size="sm" />
          </span>
        </span>
        {isVideo && (
          <>
            <span className={styles.play} aria-hidden="true">
              <Play size={24} fill="currentColor" strokeWidth={0} />
            </span>
            <span className={styles.duration}>{duration}</span>
          </>
        )}
      </div>
      <div className={styles.postBody}>
        <span className={styles.caption}>{p.caption}</span>
        <div className={styles.postMeta}>
          <span className={styles.date}>{p.date}</span>
          {/* Post links are placeholders until the source URL is in the data. */}
          <a href="#" className={styles.showPost}>
            Show Post
          </a>
        </div>
        <div className={styles.metrics}>
          {metrics.map((m) => (
            <div key={m.label} className={styles.metric}>
              <span className={styles.metricLabel}>{m.label}</span>
              <span className={styles.metricValue}>{m.value}</span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
