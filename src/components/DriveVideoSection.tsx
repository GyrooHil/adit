import { useLayoutEffect, useRef, useState } from 'react';
import { ExternalLink, Film, PlayCircle } from 'lucide-react';
import { LEARNING_VIDEO_URL } from '../data/chomskyContent';

type VideoSource =
  | { kind: 'drive'; embedUrl: string; viewUrl: string }
  | { kind: 'youtube'; embedUrl: string; viewUrl: string }
  | { kind: 'direct'; embedUrl: string; viewUrl: string };

const DRIVE_DESKTOP_WIDTH = 800;
const DRIVE_DESKTOP_HEIGHT = 450;

function parseVideoSource(rawInput: string): VideoSource | null {
  const val = rawInput.trim();
  if (!val) return null;

  const drivePatterns = [
    /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,})/,
    /drive\.google\.com\/open\?id=([a-zA-Z0-9_-]{10,})/,
    /drive\.google\.com\/uc\?(?:[^#]*&)?id=([a-zA-Z0-9_-]{10,})/,
  ];
  for (const re of drivePatterns) {
    const match = val.match(re);
    if (match?.[1]) {
      const id = match[1];
      return {
        kind: 'drive',
        embedUrl: `https://drive.google.com/file/d/${id}/preview`,
        viewUrl: `https://drive.google.com/file/d/${id}/view`,
      };
    }
  }

  const ytMatch = val.match(
    /(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch?.[1]) {
    const id = ytMatch[1];
    return {
      kind: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${id}`,
      viewUrl: `https://www.youtube.com/watch?v=${id}`,
    };
  }

  if (val.startsWith('/') || /^https?:\/\//i.test(val)) {
    return {
      kind: 'direct',
      embedUrl: val,
      viewUrl: val,
    };
  }

  if (/^[a-zA-Z0-9_-]{20,}$/.test(val)) {
    return {
      kind: 'drive',
      embedUrl: `https://drive.google.com/file/d/${val}/preview`,
      viewUrl: `https://drive.google.com/file/d/${val}/view`,
    };
  }

  return null;
}

export function DriveVideoSection() {
  const videoSource = parseVideoSource(LEARNING_VIDEO_URL);
  const frameRef = useRef<HTMLDivElement>(null);
  const [frameWidth, setFrameWidth] = useState<number>(0);

  useLayoutEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const updateWidth = () => {
      setFrameWidth(el.clientWidth);
    };

    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const shouldScaleDrive =
    videoSource?.kind === 'drive' && frameWidth > 0 && frameWidth < DRIVE_DESKTOP_WIDTH;
  const driveScale = shouldScaleDrive ? frameWidth / DRIVE_DESKTOP_WIDTH : 1;

  return (
    <section
      id="video-pembelajaran"
      className="max-w-7xl mx-auto px-4 lg:px-8 py-10 sm:py-12 border-b border-outline-variant"
    >
      <div className="flex flex-col gap-5 sm:gap-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-headline text-2xl lg:text-4xl font-bold text-on-surface text-balance">
              Video Pembelajaran
            </h2>
            <p className="font-body text-sm sm:text-base leading-relaxed text-on-surface-variant max-w-prose">
              Simak penjelasan video mengenai Context-Sensitive Grammar dan cara kerja pita terbatas pada Linear
              Bounded Automata sebelum mencoba simulator di bawah.
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-secondary whitespace-nowrap shrink-0">
            Materi Pengantar · Tipe 1 CSG &amp; LBA
          </span>
        </div>

        <div className="w-full max-w-5xl mx-auto bg-surface-container border border-outline-variant rounded-md p-2 sm:p-6 flex flex-col gap-3">
          {videoSource ? (
            <>
              <div
                ref={frameRef}
                className="relative block w-full aspect-video bg-black border border-outline-variant rounded overflow-hidden"
              >
                {videoSource.kind === 'direct' ? (
                  <video
                    src={videoSource.embedUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 w-full h-full object-contain bg-black"
                  />
                ) : (
                  <iframe
                    src={videoSource.embedUrl}
                    title="Video Pembelajaran Context-Sensitive Grammar & LBA"
                    className={
                      shouldScaleDrive
                        ? 'absolute top-0 left-0 border-0 origin-top-left'
                        : 'absolute inset-0 w-full h-full border-0'
                    }
                    style={
                      shouldScaleDrive
                        ? {
                            width: `${DRIVE_DESKTOP_WIDTH}px`,
                            height: `${DRIVE_DESKTOP_HEIGHT}px`,
                            transform: `scale(${driveScale})`,
                          }
                        : undefined
                    }
                    allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1 text-xs text-on-surface-variant">
                <span>Untuk tampilan layar penuh paling nyaman di HP, buka di tab baru:</span>
                <a
                  href={videoSource.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary rounded"
                >
                  <span>Buka Video di Layar Penuh</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </>
          ) : (
            <div className="w-full aspect-video min-h-[220px] bg-surface-container-lowest border border-outline-variant rounded flex items-center justify-center p-6 sm:p-10">
              <div className="flex flex-col items-center justify-center text-center gap-4 max-w-lg">
                <span className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-surface-container-high border border-outline-variant text-primary">
                  <Film className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-lg sm:text-xl font-bold text-on-surface">
                    Pemutar Video Pembelajaran
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                    Video materi akan ditayangkan di area ini. Sembari menunggu video dimuat, Anda dapat langsung
                    menjelajahi simulasi aturan produksi dan pita LBA di bawah.
                  </p>
                </div>
                <a
                  href="#simulator-produksi"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-container-high text-primary border border-outline-variant text-sm font-bold hover:border-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <PlayCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Lanjut ke Simulator Interaktif</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
