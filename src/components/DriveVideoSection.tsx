import { Film, PlayCircle } from 'lucide-react';
import { LEARNING_VIDEO_URL } from '../data/chomskyContent';

type VideoSource =
  | { kind: 'drive'; embedUrl: string }
  | { kind: 'youtube'; embedUrl: string }
  | { kind: 'direct'; embedUrl: string };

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
      return {
        kind: 'drive',
        embedUrl: `https://drive.google.com/file/d/${match[1]}/preview`,
      };
    }
  }

  const ytMatch = val.match(
    /(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch?.[1]) {
    return {
      kind: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}`,
    };
  }

  if (val.startsWith('/') || /^https?:\/\//i.test(val)) {
    return {
      kind: 'direct',
      embedUrl: val,
    };
  }

  if (/^[a-zA-Z0-9_-]{20,}$/.test(val)) {
    return {
      kind: 'drive',
      embedUrl: `https://drive.google.com/file/d/${val}/preview`,
    };
  }

  return null;
}

export function DriveVideoSection() {
  const videoSource = parseVideoSource(LEARNING_VIDEO_URL);

  return (
    <section
      id="video-pembelajaran"
      className="max-w-7xl mx-auto px-4 lg:px-8 py-12 border-b border-outline-variant"
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-headline text-2xl lg:text-4xl font-bold text-on-surface text-balance">
              Video Pembelajaran
            </h2>
            <p className="font-body text-base leading-relaxed text-on-surface-variant max-w-prose">
              Simak penjelasan video mengenai Context-Sensitive Grammar dan cara kerja pita terbatas pada Linear
              Bounded Automata sebelum mencoba simulator di bawah.
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-secondary whitespace-nowrap shrink-0">
            Materi Pengantar · Tipe 1 CSG &amp; LBA
          </span>
        </div>

        <div className="w-full max-w-5xl mx-auto bg-surface-container border border-outline-variant rounded-md p-4 sm:p-6">
          <div className="w-full aspect-video bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden relative flex items-center justify-center">
            {videoSource ? (
              videoSource.kind === 'direct' ? (
                <video
                  src={videoSource.embedUrl}
                  controls
                  preload="metadata"
                  className="w-full h-full object-contain bg-black"
                />
              ) : (
                <iframe
                  src={videoSource.embedUrl}
                  title="Video Pembelajaran Context-Sensitive Grammar & LBA"
                  className="w-full h-full border-0"
                  allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              )
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-6 sm:p-10 gap-4 max-w-lg">
                <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface-container-high border border-outline-variant text-primary">
                  <Film className="w-8 h-8" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-xl font-bold text-on-surface">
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
