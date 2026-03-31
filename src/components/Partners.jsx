const partners = {
  Blockchains: ["Polygon", "Flow", "TRON", "Immutable", "Algorand", "WAX"],
  "Fortune 500": ["AWS", "PwC", "Canon", "Samsung NEXT", "Christie's", "Sony", "McCain", "Brave", "DraftKings", "EY"],
  Ecosystem: ["MoonPay", "Magic Eden", "0x", "Doodles", "ConsenSys", "Rarible", "DappRadar", "Messari"],
};

export default function Partners() {
  return (
    <section className="bg-brand-dark border-t border-brand-border py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white text-center mb-3">
          Trusted by Industry Leaders
        </h2>
        <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">
          Since 2019, NFT.NYC has partnered with the leading Enterprise brands across blockchains, Fortune 500 companies, and the NFT ecosystem.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(partners).map(([category, names]) => (
            <div key={category} className="text-center">
              <h3 className="text-brand-orange font-semibold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-brand-border">
                {category}
              </h3>
              <div className="flex flex-wrap justify-center gap-2">
                {names.map((name) => (
                  <span key={name} className="px-3 py-1.5 rounded-lg bg-white/5 text-gray-300 text-sm border border-brand-border">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
