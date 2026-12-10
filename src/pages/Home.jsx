import { Link } from "react-router-dom";

// Eyebrow: Lato 700 caps at 0.16em with a short hairline rule — Brand Kit v5 §8.
function Eyebrow({ children, color, centered = false }) {
  return (
    <div className={`flex items-center gap-4 mb-8 ${centered ? "justify-center" : ""}`}>
      <div className="w-12 h-px" style={{ background: `hsl(var(--${color}))` }} />
      <span className="text-xs font-body font-bold uppercase tracking-[0.16em]" style={{ color: `hsl(var(--${color}))` }}>
        {children}
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[hsl(var(--lotus-white))]">

      {/* HERO SECTION */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden hero-gradient">
        {/* Mandala: 12-point radial rings in Gold Tint at 8% — Brand Kit v5 §9. The one large field on the page. */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.08]" style={{ backgroundImage: "repeating-radial-gradient(circle at 50% 50%, hsl(var(--golden-light)) 0, hsl(var(--golden-light)) 1px, transparent 1px, transparent 64px)" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-normal text-white mb-8 leading-[1.08] lg:tracking-[-0.02em]">
              What is your organization's human capacity worth this quarter — and is it going up or down?
            </h1>
            {/* Signature: the one gold point on the screen */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-16 bg-[hsl(var(--golden-amber))]" />
              <div className="w-2 h-2 rounded-full bg-[hsl(var(--golden-amber))]" />
              <div className="h-px w-16 bg-[hsl(var(--golden-amber))]" />
            </div>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-4 max-w-3xl mx-auto">
              Compassion 2.0 makes the human capacity of an organization visible, managed, and accountable for the first time — and proves it in the organization's own dollars.
            </p>
            <p className="text-base md:text-lg text-white/70 leading-relaxed mb-12 max-w-2xl mx-auto">
              This is not culture work. It is a function your organization is missing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/engage/start-conversation"
                className="btn-gold px-6 py-3 text-base"
              >
                Start a Strategic Conversation
              </Link>
              <Link
                to="/framework"
                className="inline-flex items-center justify-center border border-white/20 text-white hover:bg-white/[0.06] font-body font-bold px-6 py-3 text-base rounded-sm transition-colors"
              >
                Explore the Framework
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: THE PROBLEM */}
      <section className="py-24 md:py-32 bg-[hsl(var(--lotus-white))]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow color="crimson-red">The Problem</Eyebrow>
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-normal text-foreground mb-6 leading-[1.1] max-w-3xl">
              You Are Already Paying for This. It Is Filed Under Other Names
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mb-6">
              Every organization pays, every quarter, for depleted human capacity. The spend is real and recurring — but it never appears as one line, so it is never managed as one thing.
            </p>
            <p className="text-lg text-foreground leading-relaxed">Where it hides today</p>
          </div>
          {/* Where it hides: one ruled list, three columns */}
          <div className="grid md:grid-cols-3 gap-px bg-forest-ink/10 border border-forest-ink/10 mb-12">
            {[
              "Recruiting and backfill spend, filed under market conditions",
              "Cycle time, rework, and stalled decisions, filed under complexity",
              "The quiet exit of your best people, filed under retention",
            ].map((text, i) => (
              <div key={i} className="p-6 bg-[hsl(var(--lotus-white))]">
                <p className="text-base text-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          {/* Root Cause Callout */}
          <div className="p-8 md:p-10 hero-gradient rounded-lg">
            <p className="text-lg text-white/80 leading-relaxed mb-4">These costs share a single cause</p>
            <p className="text-xl md:text-2xl text-white font-display font-normal leading-snug max-w-3xl">
              The largest driver of your performance — the capacity of your people to think, coordinate, and create together — has no owner, no instrument, and no number.
            </p>
            <p className="text-lg text-white/80 leading-relaxed mt-6">
              You are not deciding whether to spend this money. You are already spending it.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION: THE SHIFT */}
      <section className="py-24 md:py-32 hero-gradient">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow color="golden-amber">The Missing Function</Eyebrow>
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-normal text-white mb-6 leading-[1.1] max-w-3xl">
              Every Other Asset Has an Officer. This One Has Nobody
            </h2>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-3xl mb-6">
              Capital reports to a CFO. Technology reports to a CTO. Headcount reports to a CHRO. The capacity those people have to perform — the thing your results actually run on — reports to no one. Compassion 2.0 built the missing function: the Chief Flourishing Officer, realized.
            </p>
            <p className="text-lg text-white leading-relaxed">What the function is made of</p>
          </div>
          <div className="grid md:grid-cols-2 gap-px bg-white/10 border border-white/10 mb-12">
            {[
              "Measurement of human capacity — derived from your own operating and financial data, never from an industry benchmark",
              "An accountability structure that keeps the number alive, quarter after quarter",
              "A claims discipline: we never assert anything your organization has not already demonstrated",
              "Flourishing is the result the function produces — measurable, and proven in financial terms",
            ].map((text, i) => (
              <div key={i} className="p-6 bg-[hsl(var(--night-sky-900))]">
                <p className="text-base text-white/90 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <p className="text-lg text-white/60 leading-relaxed max-w-3xl">
            Nobody has a flourishing budget — and nobody needs one. What an organization funds is a function and a number. Flourishing is what results.
          </p>
        </div>
      </section>

      {/* SECTION: THE CONSTRUCT */}
      <section className="py-24 md:py-32 bg-[hsl(var(--sage-mist))]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow color="tara-green">How It Works</Eyebrow>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-normal text-foreground mb-6 leading-[1.1] max-w-3xl">
            The Flourishing Construct
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mb-4">
            Behind the function sits a single integrated framework: the working model of how human capacity is built, sustained, and converted into performance.
          </p>
          <p className="text-lg text-foreground leading-relaxed mb-12">
            The Construct is built on three elements that must be designed together
          </p>
          {/* The moment: the three axes, each in its own brand color */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                symbol: "Z",
                label: "Z-Axis: Human Resonance",
                desc: "The relational and cognitive field that determines whether people can think, coordinate, and create together under pressure.",
                color: "tara-green",
              },
              {
                symbol: "AI",
                label: "AI: The Enabling Substrate",
                desc: "Organizational-scale pattern intelligence that accelerates sensing, learning, and coherence.",
                color: "royal-blue",
              },
              {
                symbol: "X",
                label: "X-Axis: Operational Execution",
                desc: "The delivery system that converts intelligence into outcomes — reliably, repeatedly, without burnout.",
                color: "golden-amber",
              },
            ].map((item, i) => (
              <div key={i} className="p-6 bg-[hsl(var(--lotus-white))] rounded-lg border border-forest-ink/10">
                <div className={`w-12 h-12 rounded-sm flex items-center justify-center mb-6 font-display font-semibold text-sm ${item.color === "golden-amber" ? "text-forest-ink" : "text-white"}`} style={{ background: `hsl(var(--${item.color}))` }}>
                  {item.symbol}
                </div>
                <h3 className="font-display font-normal text-foreground text-xl mb-3 leading-snug">{item.label}</h3>
                <p className="text-base text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mb-8">
            <p className="text-xl md:text-2xl text-foreground font-display font-normal leading-snug">
              When designed as one system, organizations learn faster than conditions change
            </p>
          </div>
          <div className="flex justify-center">
            <Link
              to="/framework"
              className="btn-night px-6 py-3 text-base"
            >
              Explore the Framework
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION: WHO THIS IS FOR */}
      <section className="py-24 md:py-32 bg-[hsl(var(--lotus-white))]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow color="night-sky">Who This Is For</Eyebrow>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-normal text-foreground mb-6 leading-[1.1] max-w-3xl">
            Who This Work Resonates With
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mb-12">
            This work is for leaders and organizations who recognize themselves here
          </p>
          <div className="grid md:grid-cols-2 gap-px bg-forest-ink/10 border border-forest-ink/10">
            {[
              "You suspect your people are capable of more than the organization lets them deliver — and you want that gap measured, not asserted",
              "You are done with benchmark decks: an industry statistic is not your number, and you know it",
              "Your CFO will not sign what they cannot audit — so every input to the number is signed before the number exists",
              "You want claims made only from what your organization has already demonstrated — never from potential, never on a promise",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-6 bg-[hsl(var(--lotus-white))]">
                <span className="shrink-0 w-6 text-sm font-body tabular-nums text-slate-sage leading-relaxed">{i + 1}</span>
                <p className="text-base text-foreground leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: INVITATION */}
      <section className="py-24 md:py-32 hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Eyebrow color="golden-amber" centered>The First Step</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-normal text-white mb-6 leading-[1.1]">
              Ninety Days to Your Number
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-12 max-w-2xl mx-auto">
              Our first engagement is a diagnostic — and the diagnostic is not a report. In ninety days it stands up your organization's own measure of human capacity: an instrument you keep, a number whose every input your CFO has signed, and a clear view of value at risk, value in hand, and value on demand — in your dollars, from your data.
            </p>
            <Link
              to="/engage/start-conversation"
              className="btn-gold px-6 py-3 text-base"
            >
              Start a Strategic Conversation
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
