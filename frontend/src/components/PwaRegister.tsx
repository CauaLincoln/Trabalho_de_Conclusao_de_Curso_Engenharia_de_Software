"use client";

import { useEffect } from "react";

export default function PwaRegister() {
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        if (registrations.length > 0) {
          Promise.all(
            registrations.map((reg) => reg.unregister())
          ).then(() => {
            if ("caches" in window) {
              window.caches.keys().then((cacheNames) => {
                Promise.all(
                  cacheNames.map((cacheName) => window.caches.delete(cacheName))
                );
              });
            }
          });
        }
      });
    }
  }, []);

  return null;
}
