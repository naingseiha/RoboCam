"use client";

import React, { useEffect, useState } from "react";
import { Download, WifiOff, X } from "lucide-react";

export function PWAProvider({ children }: { children: React.ReactNode }) {
  const [isOffline, setIsOffline] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);

  useEffect(() => {
    // Service Worker Registration
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/sw.js")
          .then((reg) => console.log("RoboCam PWA ServiceWorker registered with scope:", reg.scope))
          .catch((err) => console.log("RoboCam PWA ServiceWorker registration failed:", err));
      });
    }

    // Online/Offline status
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    setIsOffline(!navigator.onLine);

    // Install prompt capture
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setInstallPrompt(e);
      setShowInstallBanner(true);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === "accepted") {
      setShowInstallBanner(false);
    }
    setInstallPrompt(null);
  };

  return (
    <>
      {/* Offline Alert Banner */}
      {isOffline && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-amber-600/90 backdrop-blur-md text-white text-xs md:text-sm font-medium px-4 py-2 flex items-center justify-center gap-2 shadow-lg">
          <WifiOff className="w-4 h-4 animate-pulse" />
          <span>កំពុងប្រើប្រាស់ក្រៅបណ្តាញ (Offline Mode PWA Active) - អ្នកនៅតែអាចមើលឯកសារ និងប្រើ Simulator បានធម្មតា</span>
        </div>
      )}

      {/* PWA Install Banner */}
      {showInstallBanner && (
        <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 bg-slate-900/95 border border-cyan-500/50 rounded-2xl p-4 shadow-2xl max-w-sm w-[calc(100%-2rem)] backdrop-blur-xl flex flex-col gap-3 animate-float">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                RC
              </div>
              <div>
                <h4 className="text-sm font-bold text-white leading-tight">ដំឡើង RoboCam PWA</h4>
                <p className="text-xs text-slate-400 mt-0.5">ដំឡើងជា App លើទូរស័ព្ទ ឬកុំព្យូទ័រ ដើម្បីរៀននិងធ្វើ Simulation កាន់តែលឿន</p>
              </div>
            </div>
            <button
              onClick={() => setShowInstallBanner(false)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={handleInstallClick}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/25"
          >
            <Download className="w-4 h-4" />
            <span>ដំឡើងឥឡូវនេះ (Install App)</span>
          </button>
        </div>
      )}

      {children}
    </>
  );
}
