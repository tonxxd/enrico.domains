"use client";

import { useRef, useState, useCallback, useLayoutEffect } from "react";

const domains = [
  "agent2reality.com",
  "altosalentorealestate.com",
  "booki.studio",
  "cmdrr.com",
  "enrico.domains",
  "flam.ink",
  "flatpony.com",
  "kaymacor.com",
  "kontextual.design",
  "mango.ist",
  "mcp-use.run",
  "mockuper.net",
  "mvpx.app",
  "myservers.app",
  "orangoai.com",
  "orango-labs.com",
  "orango.com",
  "rkety.com",
  "tinyboxes.ai",
  "tonia.to",
  "webhookify.me",
];

function InfiniteScrollLoop({
  surroundingBackup = 4,
  outerStyle,
  innerStyle,
  children,
}: {
  surroundingBackup?: number;
  outerStyle?: React.CSSProperties;
  innerStyle?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState<number>(0);

  const backupHeight = height * surroundingBackup;

  const handleScroll = useCallback(() => {
    if (scrollRef.current) {
      const scroll = scrollRef.current.scrollTop;
      if (scroll < backupHeight || scroll >= backupHeight + height) {
        scrollRef.current.scrollTop = backupHeight + (scroll % height);
      }
    }
  }, [height, backupHeight]);

  useLayoutEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.offsetHeight);
      if (scrollRef.current) {
        scrollRef.current.scrollTop = backupHeight;
      }
    }
  }, [backupHeight]);

  return (
    <div className="infinite-scroll-loop-outer" style={outerStyle}>
      <div
        className="infinite-scroll-loop-inner"
        ref={scrollRef}
        style={{
          height,
          ...innerStyle,
        }}
        onScroll={handleScroll}
      >
        {Array(surroundingBackup)
          .fill(null)
          .map((_, i) => (
            <div key={`backup-${i}`}>{children}</div>
          ))}
        <div ref={contentRef}>{children}</div>
        {Array(surroundingBackup)
          .fill(null)
          .map((_, i) => (
            <div key={`backup-after-${i}`}>{children}</div>
          ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="h-screen bg-black text-white font-mono flex items-start overflow-hidden">
      {/* Left side - Title and by */}
      <div className="flex flex-col justify-start items-start p-8">
        <h1 className="text-3xl font-bold mb-4">enrico.domains</h1>
        <p className="text-sm">
          by{" "}
          <a
            href="https://enrico.tonia.to"
            className="underline hover:no-underline"
          >
            enrico.tonia.to
          </a>
        </p>
      </div>

      {/* Right side - Infinite scroll domains */}
      <div className="flex-1 flex items-center justify-center p-8 h-full">
        <InfiniteScrollLoop
          outerStyle={{
            position: "relative",
            height: "100%",
            width: "100%",
          }}
          innerStyle={{
            overflowY: "scroll",
            scrollbarWidth: "none",
            height: "100%",
          }}
        >
          <div className="space-y-2">
            {domains.map((domain, index) => (
              <a
                key={domain}
                href={`https://${domain}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-2xl hover:text-gray-300 transition-colors"
                style={{
                  color: `hsl(${(index / domains.length) * 360}deg 60% 70%)`,
                }}
              >
                {domain}
              </a>
            ))}
          </div>
        </InfiniteScrollLoop>
      </div>
    </div>
  );
}
