import Reveal from "./Reveal";

const steps = [
  {
    title: "It reads the page.",
    body: "Summon GlyphVoice and it looks at what is on your screen, using the local GPU to pull out the details that matter.",
  },
  {
    title: "It locks the terms.",
    body: "Product names, model names, and other proper nouns from the page are held ready before you say a word.",
  },
  {
    title: "It listens on the Neural Engine.",
    body: "Speech recognition has the Neural Engine to itself, so your words appear as you say them.",
  },
  {
    title: "It corrects with context.",
    body: "A local language model on the GPU checks what it heard against what you are looking at, and swaps the misheard words for the right spelling.",
  },
];

export default function GlyphVoiceDetails() {
  return (
    <section id="how-it-works" className="scroll-mt-28 px-4 pb-24 pt-8 md:pb-32 md:pt-12">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-moss">
            01 · How it works
          </p>
          <h2 className="font-display mt-4 text-[clamp(28px,3.4vw,48px)] leading-[1.06] tracking-[-0.015em] text-inkdark">
            Ordinary dictation hears sounds. GlyphVoice knows what you are
            looking at.
          </h2>
          <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.7] text-inksoft">
            Say &ldquo;Cohere&rdquo; and a recognizer working alone may write
            &ldquo;co here.&rdquo; If the word is on the page in front of you,
            GlyphVoice writes it the way the page does.
          </p>
          <p className="mt-8 max-w-[46ch] border-l-2 border-moss pl-4 text-[15px] leading-[1.65] text-ink">
            Everything runs on your Mac. Your voice and your screen never
            leave the machine.
          </p>
        </Reveal>

        <ol className="flex flex-col divide-y divide-line border-y border-line">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.06} className="flex gap-5 py-7 md:gap-8">
                <span className="font-mono pt-1.5 text-xs tracking-[0.18em] text-inksoft">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-2xl leading-tight text-inkdark md:text-[28px]">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[54ch] text-[16px] leading-[1.7] text-inksoft">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
