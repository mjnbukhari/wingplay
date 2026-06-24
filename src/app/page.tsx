"use client";
import { useState } from "react";
import styles from "./page.module.css";
import Header from "../components/Header";
import StepBar from "../components/StepBar";
import Step1 from "../components/Step1";
import Step2 from "../components/Step2";
import Step3 from "../components/Step3";

interface FormData {
  message: string;
  dryness: string;
  dryName: string;
  platform: string;
  type: string;
  tone: string;
}

export default function Home() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    message: "",
    dryness: "",
    dryName: "",
    platform: "",
    type: "",
    tone: "playful",
  });

  function update(key: string, value: string) {
    setFormData((prev) => ({ ...prev, [key]: value }));
  }

  function reset() {
    setFormData({ message: "", dryness: "", dryName: "", platform: "", type: "", tone: "playful" });
    setStep(0);
  }

  return (
    <div className={styles.app}>
      <Header />
      <StepBar step={step} />
      <div className={styles.content}>
        {step === 0 && <Step1 formData={formData} update={update} onNext={() => setStep(1)} />}
        {step === 1 && <Step2 formData={formData} update={update} onBack={() => setStep(0)} onNext={() => setStep(2)} />}
        {step === 2 && <Step3 formData={formData} onBack={() => setStep(1)} onReset={reset} />}
      </div>
    </div>
  );
}