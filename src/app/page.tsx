"use client";
import { useState } from "react";

export default function Page() {
  const [formData, setFormData] = useState<Record<string, string>>({
      "genre": "City Builder",
      "scale": "Personal/Intimate",
      "complexity": "Accessible",
      "features": "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
        genre: formData["genre"],
        scale: formData["scale"],
        complexity: formData["complexity"],
        features: formData["features"],
        }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      setResult(data.result);
    } catch { setError("Failed to generate content."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-950 via-slate-900 to-sky-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-sky-400 to-sky-200 bg-clip-text text-transparent">
            🏙️ AI Simulation Game Designer
          </h1>
          <p className="text-slate-400">Design deep simulation game systems</p>
        </header>

        <form onSubmit={handleGenerate} className="bg-slate-800/60 backdrop-blur rounded-2xl p-6 mb-8 border border-sky-500/20 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-sky-300 mb-2">Genre</label>
              <select value={formData["genre"]} onChange={e => setFormData({...formData, "genre": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500">
                {Array.from({length: 8}).map((_, i) => <option key={i}>{["City Builder", "Life Sim", "Vehicle Sim", "Business Tycoon", "Farming Sim", "God Game", "Medical Sim", "Space Sim"]}[i]</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-sky-300 mb-2">Scale</label>
              <select value={formData["scale"]} onChange={e => setFormData({...formData, "scale": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500">
                {Array.from({length: 6}).map((_, i) => <option key={i}>{["Personal/Intimate", "Neighborhood", "City-Wide", "Continental", "Planetary", "Galactic"]}[i]</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-sky-300 mb-2">Complexity</label>
              <select value={formData["complexity"]} onChange={e => setFormData({...formData, "complexity": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500">
                {Array.from({length: 4}).map((_, i) => <option key={i}>{["Accessible", "Intermediate", "Deep/Complex", "Ultra-Detailed Simulation"]}[i]</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-sky-300 mb-2">Key Features</label>
              <input type="text" value={formData["features"]} onChange={e => setFormData({...formData, "features": e.target.value})}
                placeholder="e.g., dynamic economy, seasonal weather..."
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" />
            </div>          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-500 hover:to-sky-400 rounded-xl font-semibold text-white transition-all disabled:opacity-50">
            {loading ? "Generating..." : "🏙️ Generate"}
          </button>
        </form>

        {error && <div className="bg-red-900/40 border border-red-500/40 rounded-xl p-4 text-red-300 mb-6">{error}</div>}

        {result && (
          <div className="bg-slate-800/60 backdrop-blur rounded-2xl p-6 border border-sky-500/20">
            <h2 className="text-xl font-bold text-sky-300 mb-4">Generated Content</h2>
            <div className="whitespace-pre-wrap text-slate-200 leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
