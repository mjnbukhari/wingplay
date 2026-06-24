import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.scanline} />
      <div className={styles.logo}>
        WING<span className={styles.accent}>PLAY</span>
      </div>
      <div className={styles.tagline}>▸ your digital wingman ◂</div>
    </header>
  );
}