/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, BookOpen, Loader2, AlertCircle } from "lucide-react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { searchShafiiFatwa } from "./services/geminiService";

export default function App() {
  const [query, setQuery] = useState("");
  const [fatwa, setFatwa] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Search button pressed, query:", query);
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    setFatwa(null);

    try {
      console.log("Calling searchShafiiFatwa...");
      const result = await searchShafiiFatwa(query);
      console.log("Result received:", result);
      setFatwa(result);
    } catch (err: any) {
      console.error("Error in handleSearch:", err);
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-emerald-200">
      {/* Header */}
      <header className="bg-emerald-900 text-emerald-50 py-12 px-4 shadow-md relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        ></div>
        <div className="max-w-3xl mx-auto relative z-10 text-center">
          <BookOpen className="w-12 h-12 mx-auto mb-4 text-emerald-300" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 tracking-tight">
            Shafi'i Fiqh Search
          </h1>
          <p className="text-emerald-200 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Discover rulings and guidance according to the classical Shafi'i
            school of jurisprudence.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        {/* Search Form */}
        <form onSubmit={handleSearch} className="mb-12 relative">
          <div className="relative flex items-center shadow-sm rounded-2xl overflow-hidden bg-white border border-stone-200 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all duration-300">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask a question (e.g., 'What are the conditions for Wudu?')"
              className="w-full py-4 pl-6 pr-16 text-lg bg-transparent border-none focus:outline-none placeholder:text-stone-400"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="absolute right-2 p-3 bg-emerald-800 text-white rounded-xl hover:bg-emerald-700 disabled:opacity-50 disabled:hover:bg-emerald-800 transition-colors"
              aria-label="Search"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Search className="w-5 h-5" />
              )}
            </button>
          </div>
        </form>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8 flex items-start text-red-800">
            <AlertCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-lg mb-1">Error</h3>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Results Area */}
        {fatwa && !isLoading && (
          <div className="bg-white rounded-3xl shadow-sm border border-stone-200 p-6 md:p-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center mb-6 pb-6 border-b border-stone-100">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-4">
                <BookOpen className="w-5 h-5 text-emerald-700" />
              </div>
              <div>
                <h2 className="text-xl font-serif font-bold text-stone-800">
                  Fatwa Response
                </h2>
                <p className="text-sm text-stone-500">
                  Based on the Shafi'i Madhhab
                </p>
              </div>
            </div>

            <div className="prose prose-stone prose-emerald max-w-none prose-headings:font-serif prose-headings:font-semibold prose-a:text-emerald-700 hover:prose-a:text-emerald-800 prose-strong:text-stone-900 prose-p:leading-relaxed">
              <Markdown remarkPlugins={[remarkGfm]}>{fatwa}</Markdown>
            </div>

            <div className="mt-10 pt-6 border-t border-stone-100 text-center text-sm text-stone-400">
              <p>
                Disclaimer: This response is generated by AI based on classical
                texts. For complex personal matters, please consult a qualified
                local scholar.
              </p>
            </div>
          </div>
        )}

        {/* Empty State / Suggestions */}
        {!fatwa && !isLoading && !error && (
          <div className="text-center py-12">
            <h3 className="text-stone-500 font-medium mb-6">Popular Topics</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Conditions of Prayer",
                "Zakat on Gold",
                "Fasting Rules",
                "Wudu Invalidators",
                "Business Transactions",
              ].map((topic) => (
                <button
                  key={topic}
                  onClick={() =>
                    setQuery(
                      `What is the Shafi'i ruling on ${topic.toLowerCase()}?`,
                    )
                  }
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-full text-sm font-medium transition-colors"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
