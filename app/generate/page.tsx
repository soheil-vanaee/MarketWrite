"use client";
import { useState } from "react";

const GeneratePage = () => {
  const [title, setTitle] = useState("");
  const [brand, setBrand] = useState("");
  const [sku, setSku] = useState("");
  const [features, setFeatures] = useState("");
  const [language, setLanguage] = useState("en");
  const [tone, setTone] = useState("Friendly");
  const [keywords, setKeywords] = useState("");
  const [selectedMarkets, setSelectedMarkets] = useState<string[]>([]);
  
  const [output, setOutput] = useState<any>(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const marketplaces = [
    { name: "Amazon", icon: "📦" },
    { name: "eBay", icon: "🛒" },
    { name: "Shopify", icon: "🏪" },
    { name: "Etsy", icon: "🎨" }
  ];

  const toggleMarket = (market: string) => {
    setSelectedMarkets(prev =>
      prev.includes(market)
        ? prev.filter(m => m !== market)
        : [...prev, market]
    );
  };

  const generateOutput = () => {
    if (!title.trim()) {
      alert("Please enter a product title.");
      return;
    }

    const featuresArray = features
      .split("\n")
      .map(f => f.trim())
      .filter(Boolean);

    if (featuresArray.length === 0) {
      alert("Please add at least one key feature.");
      return;
    }

    if (selectedMarkets.length === 0) {
      alert("Please select at least one marketplace.");
      return;
    }

    setIsGenerating(true);

    // Simulate AI generation delay
    setTimeout(() => {
      let optimizedTitle = (brand ? brand + " " : "") + title;
      const firstFeature = featuresArray[0] || "";
      if (firstFeature && !optimizedTitle.toLowerCase().includes(firstFeature.toLowerCase())) {
        optimizedTitle += " — " + firstFeature;
      }
      if (optimizedTitle.length > 140) {
        optimizedTitle = optimizedTitle.slice(0, 137) + "...";
      }

      const benefits = [
        "Premium Quality",
        "Enhanced Performance",
        "Durable Construction",
        "Advanced Technology",
        "Superior Design"
      ];
      const bullets = featuresArray.slice(0, 5).map((f, i) => 
        `${benefits[i] || "Key Feature"} — ${f}`
      );

      const description = `Discover ${optimizedTitle}, expertly crafted with ${featuresArray.slice(0, 3).join(", ")}. Perfect for those seeking quality and performance in one exceptional product.`;

      const keywordsArray = keywords.split(",").map(k => k.trim()).filter(Boolean);
      const titleWords = title.split(/\s+/).slice(0, 6);
      const backend = Array.from(new Set([...keywordsArray, ...titleWords])).slice(0, 25);

      setOutput({
        title: optimizedTitle,
        bullets,
        description,
        backend,
        markets: selectedMarkets,
        meta: { titleRaw: title, brand, sku, language, tone }
      });
      setIsGenerating(false);
    }, 1200);
  };

  const copyToClipboard = async () => {
    if (!output) return;
    
    const text = [
      "=== PRODUCT LISTING ===",
      "",
      "TITLE:",
      output.title,
      "",
      "BULLET POINTS:",
      ...output.bullets.map((b: string, i: number) => `${i + 1}. ${b}`),
      "",
      "DESCRIPTION:",
      output.description,
      "",
      "KEYWORDS:",
      output.backend.join(", "),
      "",
      `MARKETPLACES: ${output.markets.join(", ")}`
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (e) {
      alert("Copy failed — please select and copy manually.");
    }
  };

  const downloadJson = () => {
    if (!output) return;
    const blob = new Blob([JSON.stringify(output, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `product_listing_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetForm = () => {
    setTitle("");
    setBrand("");
    setSku("");
    setFeatures("");
    setKeywords("");
    setSelectedMarkets([]);
    setOutput(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white antialiased">
      {/* Header */}
      <header className="border-b border-gray-100 sticky top-0 bg-white/90 backdrop-blur-xl z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center font-bold shadow-lg">
              PH
            </div>
            <div>
              <div className="text-lg font-bold text-gray-900">Product Helper</div>
              <div className="text-xs text-gray-500">AI-Powered Generator</div>
            </div>
          </a>
          <nav className="text-sm text-gray-600 hidden md:flex gap-6 items-center">
            <a href="/" className="hover:text-gray-900 transition-colors">Home</a>
            <a href="#" className="hover:text-gray-900 transition-colors">History</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Docs</a>
            <a href="/auth/login" className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
              Sign in
            </a>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-black text-white rounded-full text-xs font-medium mb-4">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            AI-Powered Generation
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 tracking-tight">
            Create perfect product listings
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transform your product details into optimized marketplace-ready content in seconds
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Input Form */}
          <div className="space-y-6">
            {/* Product Details Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-5 flex items-center gap-2">
                <span className="w-6 h-6 bg-gray-900 text-white rounded-lg flex items-center justify-center text-xs font-bold">1</span>
                Product Details
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    maxLength={140}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full p-3 text-gray-700 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all text-sm"
                    placeholder="Wireless Bluetooth Headphones with Noise Cancelling"
                  />
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-xs text-gray-500">Make it descriptive and keyword-rich</p>
                    <p className="text-xs text-gray-400">{title.length}/140</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Brand
                    </label>
                    <input
                      type="text"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="w-full p-3 rounded-xl text-gray-700 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all text-sm"
                      placeholder="Apple"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Model/SKU
                    </label>
                    <input
                      type="text"
                      value={sku}
                      onChange={(e) => setSku(e.target.value)}
                      className="w-full p-3 text-gray-700 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all text-sm"
                      placeholder="PRO-X100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Key Features * <span className="text-gray-500 font-normal">(one per line)</span>
                  </label>
                  <textarea
                    rows={5}
                    value={features}
                    onChange={(e) => setFeatures(e.target.value)}
                    className="w-full p-3 rounded-xl border text-gray-700 border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all text-sm resize-none font-mono"
                    placeholder="Active noise cancellation&#10;40-hour battery life&#10;Premium sound quality&#10;Foldable design&#10;Comfortable ear cushions"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {features.split("\n").filter(f => f.trim()).length} features added • Recommended: 3-6
                  </p>
                </div>
              </div>
            </div>

            {/* Configuration Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-5 flex items-center gap-2">
                <span className="w-6 h-6 bg-gray-900 text-white rounded-lg flex items-center justify-center text-xs font-bold">2</span>
                Configuration
              </h2>

              <div className="space-y-5">
                {/* Marketplaces */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-3">
                    Target Marketplaces *
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {marketplaces.map((market) => (
                      <button
                        key={market.name}
                        type="button"
                        onClick={() => toggleMarket(market.name)}
                        className={`p-4 rounded-xl  text-sm font-medium transition-all border-2 ${
                          selectedMarkets.includes(market.name)
                            ? "bg-gray-900 text-white border-gray-900 shadow-lg"
                            : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div className="text-2xl mb-1">{market.icon}</div>
                        {market.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Language & Tone */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Language
                    </label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full text-gray-700 p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all text-sm"
                    >
                      <option value="en">🇺🇸 English</option>
                      <option value="de">🇩🇪 German</option>
                      <option value="fr">🇫🇷 French</option>
                      <option value="es">🇪🇸 Spanish</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Tone
                    </label>
                    <select
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      className="w-full p-3 text-gray-700 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all text-sm"
                    >
                      <option>Friendly</option>
                      <option>Professional</option>
                      <option>Persuasive</option>
                      <option>Casual</option>
                    </select>
                  </div>
                </div>

                {/* Keywords */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Keywords <span className="text-gray-500 font-normal">(comma-separated)</span>
                  </label>
                  <input
                    type="text"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    className="w-full p-3 text-gray-700 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all text-sm"
                    placeholder="wireless, bluetooth, headphones, noise cancelling"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={generateOutput}
                disabled={isGenerating}
                className="flex-1 bg-black hover:bg-gray-800 text-white py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    ✨ Generate Content
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-4 rounded-xl border-2 text-gray-700 border-gray-200 text-sm font-medium hover:bg-gray-50 transition-all"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Right Column - Output Preview */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="bg-gray-50 border-b border-gray-200 p-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <span className="w-6 h-6 bg-gray-900 text-white rounded-lg flex items-center justify-center text-xs font-bold">3</span>
                  Generated Content
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={copyToClipboard}
                    disabled={!output}
                    className="px-3 py-1.5 rounded-lg  text-gray-700 border border-gray-300 text-xs font-medium hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                  >
                    {copySuccess ? (
                      <>
                        <svg className="w-3.5 h-3.5 text-green-600"  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        Copied!
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5  text-gray-700 " fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Copy
                      </>
                    )}
                  </button>
                  <button
                    onClick={downloadJson}
                    disabled={!output}
                    className="px-3 py-1.5 text-gray-700 rounded-lg border border-gray-300 text-xs font-medium hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    JSON
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {!output ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <p className="text-gray-500 text-sm">Fill the form and click Generate to see your optimized content here</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Markets */}
                    {output.markets.length > 0 && (
                      <div>
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Marketplaces</div>
                        <div className="flex gap-2 flex-wrap">
                          {output.markets.map((market: string) => (
                            <span key={market} className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium">
                              {market}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Title */}
                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Optimized Title</div>
                      <div className="text-base font-semibold text-gray-900 leading-relaxed">
                        {output.title}
                      </div>
                    </div>

                    {/* Bullets */}
                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Key Features</div>
                      <ul className="space-y-2">
                        {output.bullets.map((bullet: string, idx: number) => (
                          <li key={idx} className="flex gap-2 text-sm text-gray-700">
                            <span className="text-gray-400 font-medium">•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Description */}
                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Product Description</div>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {output.description}
                      </p>
                    </div>

                    {/* Keywords */}
                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Backend Keywords</div>
                      <div className="flex flex-wrap gap-1.5">
                        {output.backend.map((keyword: string, idx: number) => (
                          <span key={idx} className="px-2 py-1 rounded bg-gray-50 text-gray-600 text-xs">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-20 pb-12 text-center text-xs text-black border-t border-gray-100 pt-8">
        <p>© 2024 Product Helper — AI-powered marketplace optimization</p>
      </footer>
    </div>
  );
};

export default GeneratePage;
