const quotes = [
  { text: "The Super Bowl of NFTs", source: "Coinbase" },
  { text: "The new CES for NFTs", source: "Ledger" },
  { text: "Our best marketing of the year", source: "Boson Protocol" },
  { text: "The largest and most respected NFT conference in the world", source: "Forbes" },
];

export default function Testimonials() {
  return (
    <section className="bg-brand-dark py-16 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          What Partners Say
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {quotes.map((q) => (
            <div key={q.source} className="bg-brand-card border border-brand-border rounded-2xl p-8 flex flex-col justify-between">
              <p className="text-xl md:text-2xl font-medium text-white italic leading-relaxed mb-6">
                &ldquo;{q.text}&rdquo;
              </p>
              <p className="text-brand-orange font-semibold">&mdash; {q.source}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
