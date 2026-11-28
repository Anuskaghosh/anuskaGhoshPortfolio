import type { Metadata } from "next";
import OptimizerLabDashboard from "@/components/optimizer-lab/OptimizerLabDashboard";

export const metadata: Metadata = {
  title: "Optimizer Lab | Anuska Ghosh",
  description: "An interactive deep learning experiment exploring neural network optimization.",
};

export default function OptimizerLabPage() {
  return <OptimizerLabDashboard />;
}
