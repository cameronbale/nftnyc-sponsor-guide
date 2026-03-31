export default function Header() {
  return (
    <header className="relative overflow-hidden bg-brand-dark border-b border-brand-border">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/10 via-transparent to-purple-900/10" />
      <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-orange/30 bg-brand-orange/10 text-brand-orange text-sm font-medium mb-8">
          Partnership Opportunities
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-4">
          #NFTNYC<span className="text-brand-orange">2026</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 mb-3">
          The Leading NFT Industry Event
        </p>
        <p className="text-lg text-gray-500">
          New York City &middot; 2026
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 max-w-3xl mx-auto">
          {[
            { value: "31k+", label: "Total Attendees" },
            { value: "72", label: "Countries" },
            { value: "175k+", label: "Social Followers" },
            { value: "50k+", label: "Community Members" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
