"use client";
import styles from "./Step2.module.css";
import shared from "./shared.module.css";

const PLATFORMS = [
  { val: "iMessage",           label: "iMESSAGE",    emoji: "💬" },
  { val: "WhatsApp",           label: "WHATSAPP",    emoji: "📗" },
  { val: "Instagram DM",       label: "INSTAGRAM",   emoji: "📸" },
  { val: "Facebook Messenger", label: "MESSENGER",   emoji: "💙" },
  { val: "Snapchat",           label: "SNAPCHAT",    emoji: "👻" },
  { val: "Twitter/X DM",       label: "X / TWITTER", emoji: "🐦" },
];

const TYPES = [
  { val: "friend",        label: "FRIEND",        emoji: "🤝" },
  { val: "crush",         label: "CRUSH",         emoji: "💘" },
  { val: "partner",       label: "PARTNER",       emoji: "❤️" },
  { val: "spouse",        label: "SPOUSE",        emoji: "💍" },
  { val: "situationship", label: "SITUATIONSHIP", emoji: "🫠" },
  { val: "talking stage", label: "TALKING STAGE", emoji: "😶" },
];

const TONES = [
  { val: "playful", label: "Playful 😄" },
  { val: "flirty",  label: "Flirty 😏" },
  { val: "casual",  label: "Casual 😎" },
  { val: "curious", label: "Curious 🤔" },
  { val: "funny",   label: "Funny 😂" },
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
  onBack: () => void;
  onNext: () => void;
}

export default function Step2({ formData, update, onBack, onNext }: Props) {
  const canContinue = formData.platform && formData.type;

  return (
    <div className={shared.panel}>
      <button className={shared.backBtn} onClick={onBack}>◄ BACK</button>
      <p className={shared.panelTitle}>► STEP 2 OF 3 — CONTEXT</p>
      <p className={shared.subtitle}>Where did this happen? Who sent it?</p>

      <p className={styles.sectionLabel}>PLATFORM</p>
      <div className={styles.platGrid}>
        {PLATFORMS.map((p) => (
          <button
            key={p.val}
            onClick={() => update("platform", p.val)}
            className={[styles.platBtn, formData.platform === p.val ? styles.platSelected : ""].join(" ")}
          >
            <span className={styles.platEmoji}>{p.emoji}</span>
            <span className={styles.platLabel}>{p.label}</span>
          </button>
        ))}
      </div>

      <div className={shared.divider} />

      <p className={styles.sectionLabel}>RELATIONSHIP TYPE</p>
      <div className={styles.typeGrid}>
        {TYPES.map((t) => (
          <button
            key={t.val}
            onClick={() => update("type", t.val)}
            className={[styles.typeBtn, formData.type === t.val ? styles.typeSelected : ""].join(" ")}
          >
            <span className={styles.typeEmoji}>{t.emoji}</span>
            <span className={styles.typeLabel}>{t.label}</span>
          </button>
        ))}
      </div>

      <div className={shared.divider} />

      <p className={styles.sectionLabel}>REPLY TONE</p>
      <div className={styles.toneRow}>
        {TONES.map((t) => (
          <button
            key={t.val}
            onClick={() => update("tone", t.val)}
            className={[styles.toneChip, formData.tone === t.val ? styles.toneSelected : ""].join(" ")}
          >
            {t.label}
          </button>
        ))}
      </div>

      <button className={[shared.btn, shared.btnAcc].join(" ")} onClick={onNext} disabled={!canContinue}>
        GENERATE REPLY &gt;&gt;
      </button>
    </div>
  );
}