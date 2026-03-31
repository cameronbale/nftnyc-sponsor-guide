import { useState } from "react";
import Header from "./components/Header";
import PackageCard from "./components/PackageCard";
import AlaCarteCard from "./components/AlaCarteCard";
import EditModal from "./components/EditModal";
import Partners from "./components/Partners";
import Testimonials from "./components/Testimonials";
import { defaultPackages, defaultAlaCarte } from "./data/packages";

function App() {
  const [packages, setPackages] = useState(defaultPackages);
  const [alaCarte, setAlaCarte] = useState(defaultAlaCarte);
  const [editItem, setEditItem] = useState(null);
  const [editType, setEditType] = useState(null);
  const [filter, setFilter] = useState("all");

  const filteredPackages =
    filter === "all"
      ? packages
      : filter === "premium"
      ? packages.filter((p) => p.tier === "premium")
      : packages.filter((p) => p.tier === "standard");

  const openEdit = (item, type) => {
    setEditItem(item);
    setEditType(type);
  };

  const handleSave = (updated) => {
    if (editType === "package") {
      if (updated.id) {
        setPackages((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      } else {
        setPackages((prev) => [...prev, { ...updated, id: Date.now() }]);
      }
    } else {
      if (updated.id) {
        setAlaCarte((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
      } else {
        setAlaCarte((prev) => [...prev, { ...updated, id: Date.now() }]);
      }
    }
    setEditItem(null);
  };

  const deletePackage = (id) => {
    setPackages((prev) => prev.filter((p) => p.id !== id));
  };

  const deleteAlaCarte = (id) => {
    setAlaCarte((prev) => prev.filter((a) => a.id !== id));
  };

  const addNewPackage = () => {
    openEdit(
      {
        id: null,
        tier: "standard",
        name: "",
        price: "",
        description: "",
        branding: [],
        tickets: { vip: 0, ga: 0, staff: 0 },
        billboard: "",
        speaking: "",
        expoSpace: "",
        availability: "Limited",
      },
      "package"
    );
  };

  const addNewAlaCarte = () => {
    openEdit(
      {
        id: null,
        name: "",
        price: "",
        description: "",
        availability: "Limited",
      },
      "alacarte"
    );
  };

  return (
    <div className="min-h-screen bg-brand-dark">
      <Header />
      <Testimonials />
      <Partners />

      {/* Partnership Packages */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Partnership Packages</h2>
            <p className="text-gray-500">Premium sponsorship opportunities with maximum brand visibility</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-white/5 rounded-lg p-1 border border-brand-border">
              {[
                { key: "all", label: "All" },
                { key: "premium", label: "Premium" },
                { key: "standard", label: "Standard" },
              ].map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    filter === f.key
                      ? "bg-brand-orange text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <button
              onClick={addNewPackage}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-orange text-white font-medium hover:bg-orange-600 transition-colors text-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Package
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              onEdit={(p) => openEdit(p, "package")}
              onDelete={deletePackage}
            />
          ))}
        </div>
      </section>

      {/* A La Carte Options */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-brand-border">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">A La Carte Options</h2>
            <p className="text-gray-500">Add individual sponsorship elements to customize your presence</p>
          </div>
          <button
            onClick={addNewAlaCarte}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-orange text-white font-medium hover:bg-orange-600 transition-colors text-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Option
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {alaCarte.map((item) => (
            <AlaCarteCard
              key={item.id}
              item={item}
              onEdit={(a) => openEdit(a, "alacarte")}
              onDelete={deleteAlaCarte}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-brand-border py-12 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-2xl font-bold text-white mb-2">NFT.NYC 2026</p>
          <p className="text-gray-500 mb-6">The Leading NFT Industry Event</p>
          <p className="text-sm text-gray-600">
            Late sponsorship pricing increases apply. Contact us for custom packages.
          </p>
        </div>
      </footer>

      {editItem && (
        <EditModal
          item={editItem}
          type={editType}
          onSave={handleSave}
          onClose={() => setEditItem(null)}
        />
      )}
    </div>
  );
}

export default App;
