import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PodiumIllustration } from "../../components/podium-illustration/PodiumIllustration";
import styles from "./LandingIntro.module.scss";

const FEATURES = [
  { title: "Compare brands", body: "See how your chosen brands perform across social platforms." },
  { title: "Spot competitive signals", body: "Find the differences between brands, creators and content." },
  { title: "Keep your workspace", body: "Save the view and come back to it whenever you need it." },
];

/** First-run state of the CIM landing page: pitch, illustration and what CIM does. */
export function LandingIntro({ onStart }: { onStart: () => void }) {
  return (
    <div className={styles.intro}>
      <Card className={styles.hero}>
        <div className={styles.pitch}>
          <h2 className={styles.headline}>Turn competition into intelligence.</h2>
          <p className={styles.lede}>
            Create your first CIM workspace to see how your brand performs next to up to four others.
          </p>
          <Button
            size="xl"
            className={styles.cta}
            onClick={onStart}
            trailingIcon={<ArrowRight size={16} strokeWidth={2.2} />}
          >
            <span>Let&apos;s Start Comparing</span>
          </Button>
          <p className={styles.note}>A single-brand workspace is valid. You can add brands later.</p>
        </div>
        <div className={styles.art}>
          <PodiumIllustration />
          <span className={styles.caption}>Up to five brands, side by side. See who leads and where.</span>
        </div>
      </Card>

      <ol className={styles.features}>
        {FEATURES.map((f, i) => (
          <li key={f.title} className={styles.feature}>
            <span className={styles.step} aria-hidden="true">
              {i + 1}
            </span>
            <div className={styles.featureText}>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <p className={styles.featureBody}>{f.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
