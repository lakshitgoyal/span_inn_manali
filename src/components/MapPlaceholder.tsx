import { useState } from 'react';
import { ExternalLink, Globe, Landmark, MapPin, Navigation } from 'lucide-react';
import { CONTACT_INFO } from '../data/hotelData';

type LandmarkId = 'hotel' | 'artVillage' | 'manali';

interface LandmarkInfo {
  id: LandmarkId;
  label: string;
  subtitle: string;
  description: string;
}

const LANDMARKS: LandmarkInfo[] = [
  {
    id: 'hotel',
    label: 'Span Inn & Suites by Alivaa',
    subtitle: '15 mile, Badagran Bihal, P.O. Katrain',
    description:
      'Situated at an elevation of approximately 4,800 feet along the National Highway. [Exact GPS map coordinates — placeholder, to be embedded once confirmed]',
  },
  {
    id: 'artVillage',
    label: 'Himachal Art & Craft Tourism Village',
    subtitle: 'Directly opposite the property',
    description:
      'Located opposite Span Inn & Suites by Alivaa along the National Highway at Badagran Bihal, P.O. Katrain.',
  },
  {
    id: 'manali',
    label: 'Heart of Manali',
    subtitle: 'Approximately 11 km · 15–20 min drive',
    description:
      'A peaceful retreat away from the busy town centre while remaining a comfortable 15–20-minute drive from the heart of Manali, subject to traffic and road conditions.',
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
      <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-snow-50">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            Location Map — Badagran Bihal, P.O. Katrain, Manali
          </p>
          <p className="text-xs text-slate-600">
            Elevation ~4,800 ft · Schematic overview below — launch the client’s 3D Google Earth
            project to explore the surrounding valley.
          </p>
        </div>
        <a
          href={CONTACT_INFO.googleEarthHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-pine-900 hover:bg-pine-800 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-center min-h-[40px]"
        >
          <Globe className="w-4 h-4 text-saffron-100 shrink-0" aria-hidden="true" />
          <span>Explore in Google Earth (3D)</span>
          <ExternalLink className="w-3.5 h-3.5 text-white/80 shrink-0" aria-hidden="true" />
        </a>
      </div>

      {/* Schematic Valley Map Graphic */}
      <div
        className={`relative w-full bg-[#E9F0EC] overflow-hidden select-none ${
          compact ? 'h-72 sm:h-80' : 'h-80 sm:h-96'
        }`}
        role="region"
        aria-label="Location map placeholder showing Span Inn & Suites by Alivaa at 15 mile, Badagran Bihal, P.O. Katrain, Manali"
      >
        <svg
          viewBox="0 0 900 440"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="valleyBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DCE8E1" />
              <stop offset="50%" stopColor="#EDF3EF" />
              <stop offset="100%" stopColor="#DDE7E2" />
            </linearGradient>
          </defs>
          <rect width="900" height="440" fill="url(#valleyBg)" />

          <g fill="none" stroke="#B7CCC0" strokeWidth="1.2" opacity="0.65">
            <path d="M-20 80 C 120 40, 210 150, 310 90 C 420 20, 560 70, 680 30 C 780 0, 860 50, 930 20" />
            <path d="M-20 140 C 110 110, 190 210, 320 150 C 440 95, 580 130, 720 85 C 810 55, 870 100, 930 70" />
            <path d="M-20 340 C 140 310, 240 400, 390 350 C 520 305, 650 390, 930 330" />
            <path d="M-20 390 C 180 370, 290 430, 450 395 C 600 365, 740 420, 930 385" />
          </g>

          <path d="M0 120 L70 55 L130 95 L200 35 L270 105 L0 120 Z" fill="#C9DBD1" opacity="0.6" />
          <path
            d="M660 110 L740 42 L805 88 L865 28 L900 72 L900 110 Z"
            fill="#C9DBD1"
            opacity="0.6"
          />

          {/* Beas River */}
          <path
            d="M -10 305 C 140 275, 230 215, 360 225 C 490 235, 580 155, 720 145 C 800 140, 860 125, 920 105"
            fill="none"
            stroke="#73B3C4"
            strokeWidth="18"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M -10 305 C 140 275, 230 215, 360 225 C 490 235, 580 155, 720 145 C 800 140, 860 125, 920 105"
            fill="none"
            stroke="#4E95A8"
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* National Highway */}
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

          <text
            x="140"
            y="346"
            fill="#1E293B"
            fontSize="12"
            fontWeight="600"
            transform="rotate(-11 140 346)"
          >
            National Highway · Katrain / Badagran Bihal
          </text>
          <text x="26" y="388" fill="#475569" fontSize="11" fontWeight="500">
            ← Towards Kullu / Katrain
          </text>
          <text x="690" y="132" fill="#475569" fontSize="11" fontWeight="500">
            Towards Manali (approx. 11 km) →
          </text>
        </svg>

        {/* Interactive Pins */}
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
          <span>Span Inn &amp; Suites by Alivaa</span>
        </button>

        <button
          type="button"
          onClick={() => setSelected('artVillage')}
          className={`absolute left-[38%] top-[34%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium shadow-sm transition-transform cursor-pointer whitespace-nowrap ${
            selected === 'artVillage'
              ? 'bg-pine-900 text-white scale-105'
              : 'bg-white/95 text-slate-800 hover:bg-white border border-slate-300'
          }`}
        >
          <Landmark className="w-3.5 h-3.5 text-saffron-600 shrink-0" aria-hidden="true" />
          <span>Himachal Art &amp; Craft Village</span>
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
          <span>Manali Town (~11 km)</span>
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
          <p className="text-xs text-slate-500 mt-1.5">{CONTACT_INFO.address}</p>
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
                : landmark.id === 'artVillage'
                  ? 'Opposite Landmark'
                  : 'Manali'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
