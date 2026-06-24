import styles from "./StepBar.module.css";

export default function StepBar({ step }: { step: number }) {
  return (
    <div className={styles.bar}>
      {[0, 1, 2].map((i) => (
        <div key={i} className={styles.segment}>
          <div
            className={[
              styles.dot,
              i < step ? styles.done : "",
              i === step ? styles.active : "",
            ].join(" ")}
          />
          {i < 2 && (
            <div className={[styles.line, i < step ? styles.done : ""].join(" ")} />
          )}
        </div>
      ))}
    </div>
  );
}