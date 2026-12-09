import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import logo from "@/assets/cerbere-logo.jpeg";

export const Route = createFileRoute("/blog/physical-ai-data-trust")({
  head: () => ({
    meta: [
      { title: "Physical AI Has a Data Trust Problem | Cerbere AG" },
      { name: "description", content: "Robots are only as reliable as the data used to train them. Explore dataset integrity, privacy inspection and verifiable provenance with Lethe." },
      { name: "keywords", content: "Physical AI, robotics datasets, dataset integrity, training data privacy, data provenance, Lethe, cryptographic dataset passport" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:type", content: "article" },
      { property: "og:site_name", content: "Cerbere AG" },
      { property: "og:title", content: "Physical AI Has a Data Trust Problem. We're Building Lethe to Address It." },
      { property: "og:description", content: "Before training a robot, teams need to know whether their data is intact, privacy-aware and traceable." },
      { property: "og:url", content: "https://www.cerbereag.site/blog/physical-ai-data-trust" },
      { property: "og:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.cerbereag.site/blog/physical-ai-data-trust" }],
  }),
  component: Post,
});

function Post() {
  return (
    <div className="bg-ink text-paper">
      <header className="sticky top-0 z-50 border-b border-line-black bg-ink/85 backdrop-blur-md">
        <div className="wrap flex h-[68px] items-center justify-between">
          <a href="/" className="flex items-center gap-2.5 font-mono text-[17px] font-bold">
            <img src={logo} alt="Cerbere AG logo" className="size-8 shrink-0 border border-amber/40 object-cover" />
            <span>CERBERE<span className="text-amber">&nbsp;AG</span></span>
          </a>
          <Link to="/blog" className="font-mono text-sm text-paper/70 transition-colors hover:text-amber">← Blog</Link>
        </div>
      </header>

      <article className="wrap max-w-[760px] py-16 md:py-24">
        <Reveal>
          <span className="eyebrow">Physical AI · Data trust · Research</span>
          <h1 className="mt-3 text-[clamp(30px,4.6vw,46px)] leading-[1.12]">Physical AI Has a Data Trust Problem. We're Building Lethe to Address It.</h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-7 text-paper/70">Robots are learning to perceive, navigate and act in the physical world. But before we ask whether a model is capable, we should ask a more basic question: can we trust the data used to train it?</p>
          <p className="mt-5 font-mono text-[12.5px] text-paper/40">December 9, 2026 · 7 min read</p>
        </Reveal>

        <Reveal className="mt-10 space-y-5 text-paper/80">
          <p>Physical AI depends on large and increasingly diverse datasets: camera streams, demonstrations, robot trajectories, depth sensors, audio, simulation and human feedback. These datasets are not just files. They become part of the evidence from which a robot learns how the world behaves.</p>
          <p>That creates a trust problem. A dataset can be corrupted, incomplete, misattributed or collected with privacy risks that are not obvious from its directory structure. A training pipeline may verify that files can be read while never establishing whether the underlying data has changed, where it came from or what sensitive information it contains.</p>
          <p>Model evaluation matters. Dataset trust needs to become part of the pipeline that comes before it.</p>
        </Reveal>

        <h2 className="mt-16 border-t border-line-black pt-8 text-2xl">1. Integrity: did the dataset change?</h2>
        <div className="mt-4 space-y-4 text-paper/80">
          <p>Robotics datasets are copied, converted, filtered, re-encoded and moved between storage systems. Those operations create opportunities for accidental modification and make it difficult to establish which exact version was used in a training run.</p>
          <p>Cryptographic hashes provide a practical baseline: compute a digest for each inspected file and record it in a manifest. Later, recomputing the digest can reveal whether the file differs from the recorded version. A digital signature can then protect the manifest against undetected modification by someone who does not control the signing key.</p>
          <p>These mechanisms answer a narrow but important question: whether the inspected bytes match the recorded evidence. They do not prove that the data is accurate, representative or honestly collected.</p>
        </div>

        <h2 className="mt-16 border-t border-line-black pt-8 text-2xl">2. Privacy: what is inside the data?</h2>
        <div className="mt-4 space-y-4 text-paper/80">
          <p>A robotics dataset may contain more than robot states and task labels. Camera footage can capture faces, license plates, screens, addresses and other identifying details. Audio can contain names, conversations or other personal information. Even a dataset with no obvious portrait images may reveal sensitive context through its environment.</p>
          <p>Privacy inspection is therefore a coverage problem, not a checkbox. Teams need to know which modalities were inspected, which detectors ran, how frames or samples were selected, and what was not examined. Sampling can reduce cost, but it cannot justify a claim that every frame or every recording is clean.</p>
          <p>A useful report should make uncertainty visible: detection results, severity, sampling strategy, inspection coverage and explicit gaps. OCR, license-plate detection and audio transcription can extend inspection, but each introduces its own accuracy and language limitations.</p>
        </div>

        <h2 className="mt-16 border-t border-line-black pt-8 text-2xl">3. Provenance: where did the data come from?</h2>
        <div className="mt-4 space-y-4 text-paper/80">
          <p>A hash can show that a file has not changed since it was recorded in a manifest. It cannot tell you who collected the data, under what conditions, with which robot or sensor, or whether the collection process followed the required consent and governance rules.</p>
          <p>Provenance needs structured metadata and a verifiable chain of evidence. That can include dataset identity, collection context, timestamps, transformations, tool versions, responsible parties and links to source records. Signatures can bind evidence to a key; trusted timestamping can help establish that a signed record existed by a certain time.</p>
          <p>But cryptography has boundaries. A valid signature proves control of a signing key, not a person's legal identity or the truth of every statement in the manifest. A timestamp authority attests to the existence of signed evidence at a time, not necessarily when the recording was made.</p>
        </div>

        <h2 className="mt-16 border-t border-line-black pt-8 text-2xl">4. Lethe: a dataset trust layer</h2>
        <div className="mt-4 space-y-4 text-paper/80">
          <p>We are building <strong className="text-paper">Lethe</strong> as an open-source, local-first tool for inspecting robotics and Physical AI datasets and producing cryptographically verifiable evidence about them.</p>
          <p>The current foundation focuses on dataset inventory, file hashing, signed passport metadata, format-aware inspection and sampled video-frame analysis. The goal is to give teams a reproducible record they can verify before using a dataset in a training or evaluation pipeline.</p>
          <p>Lethe is designed to run close to the data. A team should not have to upload sensitive recordings to a third-party service just to create an integrity record. The passport is evidence about what the tool inspected; it is not a certification that the dataset is safe, lawful or representative.</p>
          <p>Our roadmap includes scalable streaming manifests and Merkle proofs for very large datasets, broader privacy inspection such as OCR and license-plate detection, optional audio analysis, trusted timestamping, and interoperability with standards such as C2PA and W3C Verifiable Credentials. These are areas under development, not capabilities we claim are already complete.</p>
        </div>

        <h2 className="mt-16 border-t border-line-black pt-8 text-2xl">5. What a trustworthy dataset report should say</h2>
        <div className="mt-4 space-y-4 text-paper/80">
          <p>A useful dataset passport should avoid a simplistic green checkmark. It should state what was measured and what remains unknown.</p>
          <ul className="list-disc space-y-2 pl-6 marker:text-amber">
            <li>Which files and modalities were inventoried.</li>
            <li>Which hashes and signatures were generated, and how to verify them.</li>
            <li>Which metadata and privacy checks were performed.</li>
            <li>How much of the dataset was sampled or inspected.</li>
            <li>Which detectors, versions and configurations were used.</li>
            <li>Which risks were detected and which areas were not inspected.</li>
            <li>Which provenance claims are signed, externally timestamped or still unverified.</li>
          </ul>
          <p>This is the difference between a report that merely looks reassuring and evidence that another engineer can independently examine.</p>
        </div>

        <div className="mt-16 border-l-2 border-amber bg-black/20 p-6">
          <p className="font-mono text-[15px] leading-7 text-paper">Before you train a robot, verify the data. Not because a passport makes a dataset perfect, but because unknown integrity and privacy risks should not be invisible.</p>
        </div>

        <h2 className="mt-16 border-t border-line-black pt-8 text-2xl">Conclusion</h2>
        <div className="mt-4 space-y-4 text-paper/80">
          <p>Physical AI will need more than larger datasets. It will need better ways to establish what those datasets contain, whether they changed and what evidence supports their origin.</p>
          <p>Dataset trust will not be solved by hashes alone, by a privacy detector alone or by a blockchain label. It requires a combination of integrity verification, transparent inspection coverage, provenance and honest limits.</p>
          <p>That is the problem we are working on with Lethe.</p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line-black pt-8">
          <p className="text-sm text-paper/60">Lethe is open source and developed separately from Cerbere AG.</p>
          <a href="https://github.com/chrismsmr-celcom/lethe" target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-sm border border-line-black px-4 py-2.5 font-mono text-sm transition-colors hover:border-amber hover:text-amber">Explore Lethe on GitHub →</a>
        </div>
      </article>

      <footer className="border-t border-line-black bg-cream py-10 text-coal">
        <div className="wrap flex flex-wrap items-center justify-between gap-3.5">
          <a href="/" className="font-mono text-sm">Cerbere AG</a>
          <span className="font-mono text-xs opacity-60">© 2026 Cerbere AG. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
