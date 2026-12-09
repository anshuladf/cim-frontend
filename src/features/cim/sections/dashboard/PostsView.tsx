"use client";

import { useMemo } from "react";
import { EmptyState } from "@/components/data-display/empty-state";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { FORMAT_FILTERS } from "../../constants/dashboard.constants";
import { DrillBanner, PostCard, ResultsHeader, explorerStyles as styles } from "../../components/dashboard/ExplorerParts";
import { PartitionGate } from "../../components/dashboard/PartitionGate";
import { useCreators, usePosts } from "../../hooks/useDashboardData";
import { useDashboardScope } from "../../hooks/useDashboardScope";
import { useDashboardStore } from "../../store/dashboard.store";
import type { Creator, Post } from "../../types/dashboard.types";
import { filterPosts, postDrillChips, resultsNote } from "../../utils/dashboard/explorer";

const FORMAT_OPTIONS = FORMAT_FILTERS.map((f) => ({ value: f, label: f }));

/**
 * Content tab: posts across the brands shown, optionally drilled into from the
 * format mix. Data: posts endpoint + creators endpoint (posts reference creators
 * by index), both fetched when the tab first opens.
 */
export default function PostsView() {
  const posts = usePosts();
  const creators = useCreators();
  return (
    <PartitionGate queries={[posts, creators]} minHeight={420}>
      {() => <Posts posts={posts.data!} creators={creators.data!} />}
    </PartitionGate>
  );
}

function Posts({ posts: allPosts, creators }: { posts: Post[]; creators: Creator[] }) {
  const { overview, visible, filters } = useDashboardScope();
  const drill = useDashboardStore((s) => s.postDrill);
  const format = useDashboardStore((s) => s.formatFilter);
  const setFormat = useDashboardStore((s) => s.setFormatFilter);
  const setModule = useDashboardStore((s) => s.setModule);
  const clearPostDrill = useDashboardStore((s) => s.clearPostDrill);
  const dropPostDrill = useDashboardStore((s) => s.dropPostDrill);

  const data = useMemo(() => ({ brands: overview.brands, creators, posts: allPosts }), [overview.brands, creators, allPosts]);
  const posts = useMemo(
    () => filterPosts(data, visible, drill, format, filters.platform),
    [data, visible, drill, format, filters.platform],
  );

  return (
    <div className={styles.page}>
      {drill && (
        <DrillBanner
          source={`From ${drill.from}:`}
          chips={postDrillChips(data.brands, drill, format)}
          onBack={() => setModule("dashboard")}
          onRemove={(chip) => (chip.clears === "format" ? setFormat("All") : dropPostDrill())}
          onClear={clearPostDrill}
        />
      )}
      <ResultsHeader
        title="Posts"
        note={resultsNote(posts.length, allPosts.length, "posts", filters.platform, visible.length)}
        sortLabel="Engagements"
        filter={<SegmentedControl aria-label="Post format" value={format} onChange={setFormat} options={FORMAT_OPTIONS} />}
      />
      <div className={styles.grid}>
        {posts.map((m) => (
          <PostCard key={`${m.post.creator}-${m.post.date}`} model={m} />
        ))}
      </div>
      {posts.length === 0 && (
        <EmptyState size="lg" title="No posts match these filters" description="Remove a filter above or go back to the chart." />
      )}
    </div>
  );
}
