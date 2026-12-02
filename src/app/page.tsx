"use client";

import {
  useRef,
  useState,
  useCallback,
  useLayoutEffect,
  useEffect,
} from "react";

const domains = [
  "agent2reality.com",
  "altosalentorealestate.com",
  "booki.studio",
  "enrico.domains",
  "enricotoniato.com",
  "eto.sh",
  "etosh.com",
  "flam.ink",
  "flatpony.com",
  "geodeic.com",
  "geodic.dev",
  "geom.sh",
  "kaymacor.com",
  "legnago-psicologo.it",
  "mcp-use.run",
  "mockuper.net",
  "myservers.app",
  "oranqo.com",
  "pistacchio.dev",
  "tinyboxes.ai",
  "tonia.to",
];

// Custom hook to calculate font size based on container width
function useResponsiveFontSize(text: string, maxFontSize: number = 24) {
  const [fontSize, setFontSize] = useState(maxFontSize);
  const textRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const calculateFontSize = () => {
      if (textRef.current) {
        const container = textRef.current.parentElement;
        if (container) {
          const containerWidth = container.offsetWidth;
          const textLength = text.length;

          // Create a temporary element to measure text width
          const tempElement = document.createElement("span");
          tempElement.style.fontSize = `${maxFontSize}px`;
          tempElement.style.fontFamily = "monospace";
          tempElement.style.visibility = "hidden";
          tempElement.style.position = "absolute";
          tempElement.textContent = text;
          document.body.appendChild(tempElement);

          const textWidth = tempElement.offsetWidth;
          document.body.removeChild(tempElement);

          // Calculate the scale factor to fit the container
          const scaleFactor = Math.min(1, containerWidth / textWidth);
          const newFontSize = Math.max(12, maxFontSize * scaleFactor);

          setFontSize(newFontSize);
        }
      }
    };

    calculateFontSize();

    const handleResize = () => calculateFontSize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [text, maxFontSize]);

  return { fontSize, textRef };
}

// Component for domain links with responsive font sizing
function DomainLink({
  domain,
  index,
  color,
}: {
  domain: string;
  index: number;
  color: string;
}) {
  const { fontSize, textRef } = useResponsiveFontSize(domain, 16);

  return (
    <a
      ref={textRef}
      href={domain === "eto.sh" ? "http://eto.sh/" : `https://${domain}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block hover:opacity-70 transition-opacity"
      style={{
        color,
        fontSize: `${fontSize}px`,
        fontFamily: "monospace",
        textAlign: "center",
        whiteSpace: "nowrap",
      }}
    >
      {domain}
    </a>
  );
}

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
            <div key={`backup-${i}`} className="mb-4">
              {children}
            </div>
          ))}
        <div ref={contentRef} className="mb-4">
          {children}
        </div>
        {Array(surroundingBackup)
          .fill(null)
          .map((_, i) => (
            <div key={`backup-after-${i}`} className="mb-4">
              {children}
            </div>
          ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div
      className="h-screen font-mono flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundColor: "#F4F4EF",
        color: "black",
        border: "4px solid #D7FE8A",
      }}
    >
      {/* Title and by at the top */}
      <div
        className="flex flex-col items-center mb-0 justify-end"
        style={{ backgroundColor: "#F4F4EF" }}
      >
        <h1 className="text-4xl font-bold mb-2" style={{ color: "black" }}>
          enrico.domains
        </h1>
        <p className="text-sm" style={{ color: "black" }}>
          by{" "}
          <a
            href="https://enrico.tonia.to"
            className="underline hover:no-underline"
            style={{ color: "black" }}
          >
            enrico.tonia.to
          </a>
        </p>
      </div>

      {/* Centered infinite scroll domains */}
      <div className="flex items-center justify-center w-full max-w-4xl px-8">
        <InfiniteScrollLoop
          outerStyle={{
            position: "relative",
            height: "80vh",
            width: "100%",
          }}
          innerStyle={{
            overflowY: "scroll",
            scrollbarWidth: "none",
            height: "100%",
          }}
        >
          <div className="space-y-4 text-center">
            {domains.map((domain, index) => (
              <DomainLink
                key={domain}
                domain={domain}
                index={index}
                color="rgba(0, 0, 0, 0.7)"
              />
            ))}
          </div>
        </InfiniteScrollLoop>
      </div>
    </div>
  );
}
