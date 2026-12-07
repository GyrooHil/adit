import { motion } from 'motion/react';
import { ExternalLink, Film, PlayCircle } from 'lucide-react';
import { LEARNING_VIDEO_URL } from '../data/chomskyContent';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_VIEWPORT = { once: false, amount: 'some' } as const;

type VideoSource =
  | { kind: 'drive'; embedUrl: string; viewUrl: string }
  | { kind: 'youtube'; embedUrl: string; viewUrl: string }
  | { kind: 'direct'; embedUrl: string; viewUrl: string };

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
      embedUrl: `https://www.youtube.com/embed/${id}?rel=0&playsinline=1`,
      viewUrl: `https://www.youtube.com/watch?v=${id}`,
    };
  }

  if (val.startsWith('/') || val.startsWith('./') || /^https?:\/\//i.test(val)) {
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

  return (
    <section
      id="video-pembelajaran"
      className="max-w-7xl mx-auto px-4 lg:px-8 py-16 sm:py-20 border-b border-outline-variant"
    >
      <div className="flex flex-col gap-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto"
        >
          <span className="font-mono text-xs tracking-wide text-secondary">
            Materi Video · Tipe 1 CSG &amp; LBA
          </span>
          <h2 className="font-headline text-3xl lg:text-4xl font-bold text-on-surface text-balance">
            Video Pembelajaran
          </h2>
          <p className="font-body text-base leading-relaxed text-on-surface-variant text-pretty">
            Simak penjelasan video mengenai Context-Sensitive Grammar dan cara kerja pita terbatas pada Linear Bounded
            Automata sebelum mencoba simulator di bawah.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="w-full max-w-5xl mx-auto bg-surface-container border border-outline-variant rounded-2xl p-3 sm:p-5 flex flex-col gap-3 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(255,255,255,0.06),transparent)]"
          />

          {videoSource ? (
            <>
              <div
                data-no-flashlight="true"
                className="relative block w-full aspect-video bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden"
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
                    className="absolute inset-0 w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1 text-xs text-on-surface-variant">
                <span>Video Pembelajaran CSG &amp; LBA</span>
                <motion.a
                  href={videoSource.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary rounded"
                >
                  <span>{videoSource.kind === 'youtube' ? 'Tonton di YouTube' : 'Buka Video'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </motion.a>
              </div>
            </>
          ) : (
            <div className="w-full aspect-video min-h-[220px] bg-surface-container-lowest border border-outline-variant rounded-xl flex items-center justify-center p-6 sm:p-10">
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
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-high text-primary border border-outline-variant text-sm font-bold hover:border-outline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <PlayCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Lanjut ke Simulator Interaktif</span>
                </a>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
