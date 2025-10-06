import { useState } from "react";
import { GiftBox } from "@/components/GiftBox";
import { DrawingReveal } from "@/components/DrawingReveal";
import { HeartReveal } from "@/components/HeartReveal";

const Index = () => {
  const [step, setStep] = useState<"gift" | "drawing" | "heart">("gift");

  return (
    <div className="min-h-screen">
      {step === "gift" && <GiftBox onUnwrap={() => setStep("drawing")} />}
      {step === "drawing" && <DrawingReveal onComplete={() => setStep("heart")} />}
      {step === "heart" && <HeartReveal />}
    </div>
  );
};

export default Index;
