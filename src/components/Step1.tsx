"use client";
import styles from "./Step1.module.css";
import shared from "./shared.module.css";

const DRY_LEVELS = [
  { val: "low",      name: "Mood Swing",        label: "LOW",      emoji: "🌵" },
  { val: "mild",     name: "Dried Pineapple",   label: "MILD",     emoji: "🍍" },
  { val: "high",     name: "Desert Cactus",     label: "HIGH",     emoji: "🏜️" },
  { val: "critical", name: "We Got a Man Down", label: "CRITICAL", emoji: "🆘" },
];

interface FormData {
  message: string;
  dryness: string;
  dryName: string;
  platform: string;
  type: string;
  tone: string;
}

interface Props {
  formData: FormData;
  update: (key: string, value: string) => void;
  onNext: () => void;
}

export default function Step1({ formData, update, onNext }: Props) {
  const canContinue = formData.message.trim().length > 0 && formData.dryness;

  return (
    <div className={shared.panel}>
      <p className={shared.panelTitle}>► STEP 1 OF 3 — THE DRY MESSAGE</p>
      <p className={shared.subtitle}>Paste the message that killed the convo. Every conversation can be saved.</p>

      <textarea
        className={styles.textarea}
        value={formData.message}
        onChange={(e) => update("message", e.target.value)}
        placeholder={'"k", "lol", "ok cool", "nm u?"...'}
        rows={4}
        maxLength={500}
      />
      <p className={styles.charHint}>{formData.message.length} / 500</p>

      <div className={shared.divider} />
      <p className={shared.panelTitle} style={{ marginBottom: "14px" }}>► SELECT DRYNESS LEVEL</p>

      <div className={styles.dryGrid}>
        {DRY_LEVELS.map((d) => (
          <button
            key={d.val}
            onClick={() => { update("dryness", d.val); update("dryName", d.name); }}
            className={[styles.dryCard, formData.dryness === d.val ? styles.selected : ""].join(" ")}
          >
            <span className={styles.emoji}>{d.emoji}</span>
            <span className={styles.dryLabel}>{d.label}</span>
            <span className={styles.dryName}>{d.name}</span>
            {formData.dryness === d.val && <span className={styles.check}>✔</span>}
          </button>
        ))}
      </div>

      <button className={[shared.btn, shared.btnAcc].join(" ")} onClick={onNext} disabled={!canContinue}>
        CONTINUE &gt;&gt;
      </button>
    </div>
  );
}