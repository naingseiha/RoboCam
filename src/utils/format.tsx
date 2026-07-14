import React from "react";

/**
 * Splits a mixed Khmer/English string and wraps English sections in a font-sans span
 * to prevent them from rendering with the Khmer Koulen font.
 */
export function formatKhmerEnglish(text: string): React.ReactNode[] {
  if (!text) return [];
  // Regex to split by blocks of English letters, numbers, spaces, and common symbols like () / & + - .
  const parts = text.split(/([A-Za-z0-9\s\(\)\/\&\-\.\+\:\d]+)/);
  return parts.map((part, idx) => {
    // If the part contains any alphanumeric English character
    if (/[A-Za-z0-9]/.test(part)) {
      return (
        <span key={idx} className="font-sans font-bold tracking-normal">
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}
