import HomeProject from "../HomeProject";
import poster from "../../assets/projects/conn/poster.png";
import HomeProjectImage from "../HomeProjectImage";

export default function Connectome() {
  return (
    <HomeProject
      title="Brain Connectomic Extraction"
      role={"August 2026 – December 2026"}
      bullets={[
        "Led a team of six software members on technological subprojects and tasks, including synthetic data and functional graphing",
        "Extracted anatomical synapse connections between neurons from purely functional information and calcium-imaged activity",
        "Developed an NCN-inspired graphical neural network (GNN) model architecture for robust, performant feature merging and connectome extraction",
        "Parsed, processed, and operated on petabyte-sized MICrONS database",
        "Designed AI benchmarks and metrics to perform proper model analysis, including distance-matched AUC scores and covarying with distance and calcium trace correlation",
        "Achieved 0.29 average precision (AP) on synthetic connectivity prediction, outperforming correlation-based (0.16) and distance-based (0.07) baselines",
        "Achieved 0.90 AUC, compared to 0.87 for correlation and 0.62 for distance-based prediction",
        "Achieved 0.66 distance-matched AUC, outperforming correlation-based (0.50) and distance-based (0.61) baselines, demonstrating improved connectivity inference beyond soma-distance biases",
      ]}
      links={[
        {
          name: "GitHub",
          href: "https://github.com/12Jeef/NTAB_F26_Connectomics",
        },
        {
          name: "Poster",
          href: "https://docs.google.com/presentation/d/1d-xquzvFQb9oNr0SCY_--r1Gv2dby665_V4NEeT5v4Y/edit?usp=sharing",
        },
      ]}
      stats={[
        { amount: "0.31", description: "f1 score" },
        { amount: "0.66", description: "auc" },
        { amount: "YES", description: "beats bench" },
      ]}
    >
      <HomeProjectImage
        src={poster}
        className="max-h-[75vh] flex-1 m-2"
        description="Presented poster at Frontier Tower SF symposium"
      />
    </HomeProject>
  );
}
