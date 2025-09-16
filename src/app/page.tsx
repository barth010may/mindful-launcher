"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Quotes about time (moved outside component to avoid ESLint deps warning)
const quotes = [
  "“Lost time is never found again.” – Benjamin Franklin",
  "“Time is the most valuable thing a man can spend.” – Theophrastus",
  "“You may delay, but time will not.” – Benjamin Franklin",
  "“The key is in not spending time, but in investing it.” – Stephen R. Covey",
  "“Ordinary people think merely of spending time, great people think of using it.” – Arthur Schopenhauer",
  "“A man who dares to waste one hour of time has not discovered the value of life.” – Charles Darwin",
  "“Time is what we want most, but what we use worst.” – William Penn",
  "“The future depends on what you do today.” – Mahatma Gandhi",
  "“Don’t count every hour in the day, make every hour in the day count.” – Unknown",
  "“The bad news is time flies. The good news is you’re the pilot.” – Michael Altshuler",
];

export default function Home() {
  const [intention, setIntention] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [intentionChars, setIntentionChars] = useState(0);
  const [showPrompt, setShowPrompt] = useState(false);

  const apps = {
    instagram: "instagram://",
    tiktok: "snssdk1233://",
    twitter: "twitter://",
    youtube: "youtube://",
  };

  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [quoteChars, setQuoteChars] = useState(0);

  const handleSubmit = () => {
    if (input.trim() !== "") {
      setIntention(input.trim());
      setIntentionChars(0);
      setShowPrompt(true);
      setCurrentQuoteIndex(0);
      setQuoteChars(0);
    }
  };

  const openApp = (app: keyof typeof apps) => {
    window.location.href = apps[app];
  };

  // Typewriter effect for intention
  useEffect(() => {
    if (!intention) return;
    if (intentionChars < intention.length) {
      const timeout = setTimeout(() => {
        setIntentionChars((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [intentionChars, intention]);

  // Typewriter effect for quotes
  useEffect(() => {
    const quote = quotes[currentQuoteIndex];
    if (quoteChars < quote.length) {
      const timeout = setTimeout(() => {
        setQuoteChars((prev) => prev + 1);
      }, 40);
      return () => clearTimeout(timeout);
    } else {
      // After finishing typing, wait 4s then switch to next quote
      const switchTimeout = setTimeout(() => {
        setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
        setQuoteChars(0);
      }, 4000);
      return () => clearTimeout(switchTimeout);
    }
  }, [quoteChars, currentQuoteIndex]);

  return (
    <main className="flex flex-col items-center justify-center h-screen bg-gray-900 text-gray-100 p-6">
      <AnimatePresence mode="wait">
        {!intention ? (
          // Input screen
          <motion.div key="prompt" className="bg-gray-800 p-6 rounded-2xl shadow-lg text-center w-full max-w-md">
            <h1 className="text-2xl font-bold mb-4">What’s your intention right now?</h1>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Write your intention..."
              className="bg-gray-700 text-gray-100 border border-gray-600 rounded-xl p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
            />
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleSubmit}
              className="bg-blue-600 text-white py-2 px-6 rounded-xl hover:bg-blue-500 transition"
            >
              Confirm
            </motion.button>
          </motion.div>
        ) : showPrompt ? (
          // Reflection screen
          <motion.div key="reflection" className="bg-gray-800 p-6 rounded-2xl shadow-lg text-center w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">
              You wrote:{" "}
              <span className="italic text-blue-300">
                &quot;{intention.slice(0, intentionChars)}&quot;
              </span>
            </h2>
            <p className="mb-6 text-lg text-gray-300 italic">
              {quotes[currentQuoteIndex].slice(0, quoteChars)}
            </p>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowPrompt(false)}
              className="bg-green-600 text-white py-2 px-6 rounded-xl hover:bg-green-500 transition"
            >
              Continue
            </motion.button>
          </motion.div>
        ) : (
          // App selection screen
          <motion.div key="apps" className="bg-gray-800 p-6 rounded-2xl shadow-lg text-center w-full max-w-md">
            <h2 className="text-xl font-semibold mb-2">
              You wrote: <span className="italic text-blue-300">&quot;{intention}&quot;</span>
            </h2>
            <p className="mb-4">Now, where would you like to go?</p>
            <div className="grid gap-3">
              {Object.entries(apps).map(([name]) => (
                <motion.button
                  key={name}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => openApp(name as keyof typeof apps)}
                  className={`py-2 px-4 rounded-xl text-white transition ${
                    name === "instagram"
                      ? "bg-gray-700 hover:bg-gray-600"
                      : name === "tiktok"
                      ? "bg-gray-700 hover:bg-gray-600"
                      : name === "twitter"
                      ? "bg-gray-700 hover:bg-gray-600"
                      : "bg-gray-700 hover:bg-gray-600"
                  }`}
                >
                  Open {name.charAt(0).toUpperCase() + name.slice(1)}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
