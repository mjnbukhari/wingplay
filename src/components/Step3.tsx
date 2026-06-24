"use client";
import { useState, useEffect } from "react";
import styles from "./Step3.module.css";
import shared from "./shared.module.css";

const LOADING_MSGS = [
  "WINGPLAY THINKING...",
  "READING THE VIBES...",
  "CALCULATING RIZZ...",
  "CRAFTING THE LINE...",
  "ALMOST THERE...",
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
  onBack: () => void;
  onReset: () => void;
}

export default function Step3({ formData, onBack, onReset }: Props) {
  const [result, setResult]         = useState<{ reply: string; reason: string } | null>(null);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState<string | null>(null);
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MSGS[0]);
  const [copied, setCopied]         = useState(false);

  useEffect(() => { generate(); }, []);

  useEffect(() => {
    if (!loading) return;
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % LOADING_MSGS.length;
      setLoadingMsg(LOADING_MSGS[i]);
    }, 900);
    return () => clearInterval(interval);
  }, [loading]);

  async function generate() {
    setLoading(true); setResult(null); setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError("Generation failed. Check your GEMINI_API_KEY in .env.local");
    } finally {
      setLoading(false);
    }
  }

  function copy() {
    if (!result) return;
    navigator.clipboard.writeText(result.reply).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={shared.panel}>
      <button className={shared.backBtn} onClick={onBack}>◄ BACK</button>
      <p className={shared.panelTitle}>► STEP 3 OF 3 — YOUR WINGPLAY</p>

      <div className={styles.badges}>
        <span className={[styles.badge, styles.red].join(" ")}>{formData.dryName?.toUpperCase()}</span>
        <span className={[styles.badge, styles.green].join(" ")}>{formData.platform?.toUpperCase()}</span>
        <span className={[styles.badge, styles.gold].join(" ")}>{formData.type?.toUpperCase()}</span>
        <span className={styles.badge}>{formData.tone?.toUpperCase()} TONE</span>
      </div>

      {loading && (
        <div className={styles.loadingArea}>
          <div className={styles.dots}>
            <div className={styles.dot} />
            <div className={styles.dot} />
            <div className={styles.dot} />
          </div>
          <p className={styles.loadingMsg}>{loadingMsg}</p>
        </div>
      )}

      {error && (
        <div className={styles.errorBox}>
          <p className={styles.errorText}>{error}</p>
          <button className={[shared.btn, shared.btnAcc].join(" ")} onClick={generate}>TRY AGAIN</button>
        </div>
      )}

      {result && !loading && (
        <div className={styles.resultArea}>
          <p className={shared.subtitle}>Here&apos;s your line. Send it 👑</p>
          <div className={styles.resultBox}>
            <p className={styles.resultLabel}>► WINGPLAY SUGGESTS</p>
            <p className={styles.resultText}>{result.reply}</p>
          </div>
          <div className={styles.actions}>
            <button className={styles.copyBtn} onClick={copy}>{copied ? "✔ COPIED!" : "📋 COPY"}</button>
            <button className={styles.regenBtn} onClick={generate}>🎲 ANOTHER ONE</button>
          </div>
          <div className={shared.divider} />
          <p className={shared.subtitle} style={{ marginBottom: "10px", fontSize: "15px" }}>Why this works:</p>
          <div className={[styles.resultBox, styles.reasonBox].join(" ")}>
            <p className={styles.reasonText}>{result.reason}</p>
          </div>
          <button className={shared.btn} onClick={onReset} style={{ marginTop: "16px" }}>← SAVE ANOTHER CONVO</button>
        </div>
      )}
    </div>
  );
}