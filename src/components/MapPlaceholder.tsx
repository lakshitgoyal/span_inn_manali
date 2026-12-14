import { useState } from 'react';
import { Compass, MapPin, Navigation, Waves, Wind } from 'lucide-react';

type LandmarkId = 'hotel' | 'dobhi' | 'beas' | 'manali';

interface LandmarkInfo {
  id: LandmarkId;
  label: string;
  subtitle: string;
  description: string;
}

const LANDMARKS: LandmarkInfo[] = [
  {
    id: 'hotel',
    label: 'Span Inn & Suites',
    subtitle: 'Kullu–Manali National Highway',
    description:
      'Highway-side mountain property with convenient access for arrivals from Kullu or Manali. [Exact GPS coordinates — placeholder, to be confirmed by client]',
  },
  {
    id: 'dobhi',
    label: 'Dobhi Adventure Hub',
    subtitle: 'Close to Dobhi, Kullu Valley',
    description:
      'One of the popular adventure hubs of the Kullu Valley, renowned for tandem paragliding flights over pine forests and valley terraces.',
  },
  {
    id: 'beas',
    label: 'Beas River',
    subtitle: 'Kullu Valley Corridor',
    description:
      'Glacier-fed Himalayan river running alongside the valley floor—home to exhilarating white-water river rafting and scenic riverside views.',
  },
  {
    id: 'manali',
    label: 'Manali Town',
    subtitle: 'Approximately 17 miles north',
    description:
      'Easy day-trip access north along the Kullu–Manali National Highway to explore Manali’s temples, markets, and mountain sights.',
  },
];

interface MapPlaceholderProps {
  compact?: boolean;
}

export function MapPlaceholder({ compact = false }: MapPlaceholderProps) {
  const [selected, setSelected] = useState<LandmarkId>('hotel');
  const activeLandmark = LANDMARKS.find((item) => item.id === selected) ?? LANDMARKS[0];

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-snow-50">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            Location Map — Kullu–Manali National Highway
          </p>
          <p className="text-xs text-slate-600">
            [Embedded map placeholder — live interactive Google Map to be added once exact address is confirmed]
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-pine-900 font-medium whitespace-nowrap shrink-0">
          <Compass className="w-4 h-4 text-saffron-600" aria-hidden="true" />
          <span>Kullu Valley, Himachal Pradesh</span>
        </div>
      </div>

      {/* Schematic Himalayan Valley Map Graphic */}
      <div
        className={`relative w-full bg-[#E9F0EC] overflow-hidden select-none ${
          compact ? 'h-72 sm:h-80' : 'h-80 sm:h-96'
        }`}
        role="region"
        aria-label="Schematic location map placeholder showing Span Inn & Suites on the Kullu–Manali National Highway near Dobhi"
      >
        <svg
          viewBox="0 0 900 440"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Subtle alpine elevation contours */}
          <defs>
            <linearGradient id="valleyBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DCE8E1" />
              <stop offset="50%" stopColor="#EDF3EF" />
              <stop offset="100%" stopColor="#DDE7E2" />
            </linearGradient>
          </defs>
          <rect width="900" height="440" fill="url(#valleyBg)" />

          {/* Topographic contour lines */}
          <g fill="none" stroke="#B7CCC0" strokeWidth="1.2" opacity="0.65">
            <path d="M-20 80 C 120 40, 210 150, 310 90 C 420 20, 560 70, 680 30 C 780 0, 860 50, 930 20" />
            <path d="M-20 140 C 110 110, 190 210, 320 150 C 440 95, 580 130, 720 85 C 810 55, 870 100, 930 70" />
            <path d="M-20 340 C 140 310, 240 400, 390 350 C 520 305, 650 390, 930 330" />
            <path d="M-20 390 C 180 370, 290 430, 450 395 C 600 365, 740 420, 930 385" />
          </g>

          {/* Mountain ridge silhouettes in top corners */}
          <path
            d="M0 120 L70 55 L130 95 L200 35 L270 105 L0 120 Z"
            fill="#C9DBD1"
            opacity="0.6"
          />
          <path
            d="M660 110 L740 42 L805 88 L865 28 L900 72 L900 110 Z"
            fill="#C9DBD1"
            opacity="0.6"
          />

          {/* Beas River curving across the valley */}
          <path
            d="M -10 305 C 140 275, 230 215, 360 225 C 490 235, 580 155, 720 145 C 800 140, 860 125, 920 105"
            fill="none"
            stroke="#73B3C4"
            strokeWidth="20"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M -10 305 C 140 275, 230 215, 360 225 C 490 235, 580 155, 720 145 C 800 140, 860 125, 920 105"
            fill="none"
            stroke="#4E95A8"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Kullu-Manali National Highway */}
          <path
            d="M -10 355 C 150 320, 270 275, 420 265 C 570 255, 680 205, 910 150"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M -10 355 C 150 320, 270 275, 420 265 C 570 255, 680 205, 910 150"
            fill="none"
            stroke="#334155"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M -10 355 C 150 320, 270 275, 420 265 C 570 255, 680 205, 910 150"
            fill="none"
            stroke="#F8FAF9"
            strokeWidth="1.5"
            strokeDasharray="10 10"
          />

          {/* Highway & River Labels */}
          <text
            x="150"
            y="346"
            fill="#1E293B"
            fontSize="12"
            fontWeight="600"
            transform="rotate(-11 150 346)"
          >
            Kullu–Manali National Highway
          </text>
          <text
            x="220"
            y="214"
            fill="#1D5B6B"
            fontSize="12"
            fontWeight="600"
            transform="rotate(-8 220 214)"
          >
            Beas River
          </text>
          <text x="26" y="388" fill="#475569" fontSize="11" fontWeight="500">
            ← Towards Kullu
          </text>
          <text x="730" y="132" fill="#475569" fontSize="11" fontWeight="500">
            Towards Manali (approx. 17 miles) →
          </text>
        </svg>

        {/* Interactive Pin Buttons */}
        <button
          type="button"
          onClick={() => setSelected('hotel')}
          className={`absolute left-[46%] top-[56%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold shadow-md transition-transform cursor-pointer whitespace-nowrap ${
            selected === 'hotel'
              ? 'bg-pine-900 text-white scale-105 ring-2 ring-saffron-500'
              : 'bg-white text-pine-900 hover:bg-pine-50 border border-pine-900/20'
          }`}
        >
          <MapPin className="w-4 h-4 text-saffron-500 shrink-0" aria-hidden="true" />
          <span>Span Inn &amp; Suites</span>
        </button>

        <button
          type="button"
          onClick={() => setSelected('dobhi')}
          className={`absolute left-[31%] top-[33%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium shadow-sm transition-transform cursor-pointer whitespace-nowrap ${
            selected === 'dobhi'
              ? 'bg-pine-900 text-white scale-105'
              : 'bg-white/95 text-slate-800 hover:bg-white border border-slate-300'
          }`}
        >
          <Wind className="w-3.5 h-3.5 text-saffron-600 shrink-0" aria-hidden="true" />
          <span>Dobhi</span>
        </button>

        <button
          type="button"
          onClick={() => setSelected('beas')}
          className={`absolute left-[63%] top-[36%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium shadow-sm transition-transform cursor-pointer whitespace-nowrap ${
            selected === 'beas'
              ? 'bg-pine-900 text-white scale-105'
              : 'bg-white/95 text-slate-800 hover:bg-white border border-slate-300'
          }`}
        >
          <Waves className="w-3.5 h-3.5 text-[#2F7A8D] shrink-0" aria-hidden="true" />
          <span>Beas River</span>
        </button>

        <button
          type="button"
          onClick={() => setSelected('manali')}
          className={`absolute right-4 sm:right-6 top-[22%] flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium shadow-sm transition-transform cursor-pointer whitespace-nowrap ${
            selected === 'manali'
              ? 'bg-pine-900 text-white scale-105'
              : 'bg-white/95 text-slate-800 hover:bg-white border border-slate-300'
          }`}
        >
          <Navigation className="w-3.5 h-3.5 text-saffron-600 shrink-0" aria-hidden="true" />
          <span>Manali (approx. 17 miles)</span>
        </button>
      </div>

      {/* Selected Landmark Details Bar */}
      <div className="p-5 bg-white border-t border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <h3 className="font-serif text-base font-semibold text-slate-900">
              {activeLandmark.label}
            </h3>
            <span className="text-xs text-slate-400" aria-hidden="true">
              ·
            </span>
            <span className="text-xs font-medium text-pine-800">{activeLandmark.subtitle}</span>
          </div>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            {activeLandmark.description}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-snow-100 rounded-lg shrink-0 self-start md:self-center">
          {LANDMARKS.map((landmark) => (
            <button
              key={landmark.id}
              type="button"
              onClick={() => setSelected(landmark.id)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selected === landmark.id
                  ? 'bg-white text-pine-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {landmark.id === 'hotel'
                ? 'Hotel'
                : landmark.id === 'dobhi'
                  ? 'Dobhi'
                  : landmark.id === 'beas'
                    ? 'Beas River'
                    : 'Manali'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
