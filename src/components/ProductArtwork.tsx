import React, { useState } from 'react';
import type { CategoryId, ProductArtworkSpec } from '../data/products';

interface ProductArtworkProps {
  category: CategoryId;
  artwork: ProductArtworkSpec;
  name: string;
  imageUrl?: string;
  className?: string;
  showLabel?: boolean;
}

const BACKDROP_STYLES: Record<ProductArtworkSpec['backdrop'], string> = {
  ice: 'from-[#EFF6FC] via-[#E4F0FB] to-[#D6E8F8]',
  sky: 'from-[#F0F9FF] via-[#E2F1FB] to-[#CFE6F7]',
  mist: 'from-[#F4F8FC] via-[#E8F1F8] to-[#DCE8F2]',
  slate: 'from-[#EEF3F9] via-[#E1EBF5] to-[#D4E2F0]',
};

/**
 * Renders either a real studio photograph (with safe fallback) or a bespoke
 * industrial-design hardware SVG tailored uniquely to each product.
 */
export const ProductArtwork: React.FC<ProductArtworkProps> = ({
  category,
  artwork,
  name,
  imageUrl,
  className = '',
  showLabel = true,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#071226] ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  const { variant, primary, secondary, accent, screen, backdrop, detailLabel } = artwork;
  const uid = `${category}-${variant}-${primary.replace('#', '')}-${accent.replace('#', '')}`;

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${BACKDROP_STYLES[backdrop]} flex items-center justify-center ${className}`}
      role="img"
      aria-label={name}
    >
      {/* Subtle architectural light arc */}
      <div
        className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-35 blur-2xl"
        style={{ background: accent }}
      />
      <div
        className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full opacity-20 blur-2xl"
        style={{ background: primary }}
      />

      <svg
        viewBox="0 0 280 210"
        className="relative z-10 w-[86%] h-[86%] transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`body-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={primary} />
            <stop offset="100%" stopColor={secondary} />
          </linearGradient>
          <linearGradient id={`screen-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={screen} />
            <stop offset="70%" stopColor={primary} />
            <stop offset="100%" stopColor={accent} stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id={`accent-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accent} />
            <stop offset="100%" stopColor={secondary} />
          </linearGradient>
          <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#071226" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#071226" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="140" cy="182" rx="74" ry="10" fill={`url(#shadow-${uid})`} />

        {category === 'watches' && (
          <g transform={`translate(140, 102) rotate(${(variant % 3 - 1) * 5})`}>
            {/* Top & Bottom Strap */}
            <rect x="-24" y="-82" width="48" height="44" rx="10" fill={`url(#body-${uid})`} opacity="0.95" />
            <rect x="-24" y="38" width="48" height="44" rx="10" fill={`url(#body-${uid})`} opacity="0.95" />
            <rect x="-18" y="-76" width="36" height="4" rx="2" fill={secondary} opacity="0.45" />
            <rect x="-18" y="-66" width="36" height="4" rx="2" fill={secondary} opacity="0.35" />
            <rect x="-18" y="60" width="36" height="4" rx="2" fill={secondary} opacity="0.35" />
            <rect x="-18" y="70" width="36" height="4" rx="2" fill={secondary} opacity="0.45" />
            {/* Side crown */}
            <rect x="40" y="-12" width="9" height="18" rx="3" fill={secondary} />
            <rect x="40" y="13" width="6" height="14" rx="2" fill={accent} />

            {variant % 2 === 0 ? (
              <>
                <circle cx="0" cy="0" r="46" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="2.5" />
                <circle cx="0" cy="0" r="38" fill={`url(#screen-${uid})`} />
                <circle cx="0" cy="0" r="31" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="132 70" strokeLinecap="round" opacity="0.88" />
                <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700" fontFamily="Poppins, sans-serif">
                  {detailLabel}
                </text>
                <text x="0" y="18" textAnchor="middle" fill={accent} fontSize="7" fontWeight="600" letterSpacing="1.2">
                  HEART · 74
                </text>
              </>
            ) : (
              <>
                <rect x="-42" y="-46" width="84" height="92" rx="24" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="2" />
                <rect x="-35" y="-39" width="70" height="78" rx="18" fill={`url(#screen-${uid})`} />
                <rect x="-24" y="-22" width="48" height="6" rx="3" fill={accent} opacity="0.85" />
                <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="Poppins, sans-serif">
                  {detailLabel}
                </text>
                <rect x="-18" y="16" width="36" height="5" rx="2.5" fill="#FFFFFF" opacity="0.25" />
                <rect x="-18" y="16" width="24" height="5" rx="2.5" fill={accent} />
              </>
            )}
          </g>
        )}

        {category === 'mobiles' && (
          <g transform={`translate(140, 102) rotate(${(variant % 3 - 1) * 4})`}>
            {/* Back camera phone tilted slightly behind */}
            <g transform="translate(-32, -4) rotate(-8)">
              <rect x="-34" y="-68" width="68" height="136" rx="14" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.5" />
              {/* Camera module */}
              <rect x="-26" y="-60" width={variant % 2 === 0 ? 30 : 22} height={variant % 3 === 0 ? 34 : 44} rx="8" fill="#050D1C" opacity="0.72" />
              <circle cx="-15" cy="-49" r="6" fill="#1E293B" stroke={accent} strokeWidth="1.2" />
              <circle cx="-15" cy="-34" r="6" fill="#1E293B" stroke={secondary} strokeWidth="1.2" />
              {variant % 2 === 0 && (
                <circle cx="-2" cy="-42" r="5" fill="#1E293B" stroke={accent} strokeWidth="1" />
              )}
            </g>
            {/* Front screen phone */}
            <g transform="translate(22, 6) rotate(4)">
              <rect x="-36" y="-72" width="72" height="144" rx="15" fill={`url(#body-${uid})`} stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1" />
              <rect x="-32" y="-67" width="64" height="134" rx="12" fill={`url(#screen-${uid})`} />
              {/* Abstract wave wallpaper */}
              <path d="M-32,12 Q-8,-22 32,4 L32,67 L-32,67 Z" fill={accent} opacity="0.28" />
              <path d="M-32,34 Q6,-6 32,26 L32,67 L-32,67 Z" fill={accent} opacity="0.18" />
              <circle cx="0" cy="-58" r="2.8" fill="#030712" />
              {showLabel && (
                <text x="0" y="5" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Poppins, sans-serif" opacity="0.92">
                  {detailLabel}
                </text>
              )}
              <rect x="-14" y="58" width="28" height="3" rx="1.5" fill="#FFFFFF" opacity="0.5" />
            </g>
          </g>
        )}

        {category === 'laptops' && (
          <g transform="translate(140, 108)">
            {/* Lid */}
            <path d="M-78,-62 L78,-62 Q84,-62 84,-56 L84,30 L-84,30 L-84,-56 Q-84,-62 -78,-62 Z" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.5" />
            <rect x="-77" y="-55" width="154" height="78" rx="4" fill={`url(#screen-${uid})`} />
            {/* Screen glowing wave */}
            <path d={`M-77,${-8 + (variant % 3) * 8} Q-15,-48 35,-6 T77,-32 L77,23 L-77,23 Z`} fill={accent} opacity="0.34" />
            <path d="M-77,6 Q10,-26 77,10 L77,23 L-77,23 Z" fill="#FFFFFF" opacity="0.12" />
            {showLabel && (
              <text x="0" y="-14" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Poppins, sans-serif" opacity="0.95">
                {detailLabel}
              </text>
            )}
            {/* Webcam dot */}
            <circle cx="0" cy="-58.5" r="1.8" fill={accent} opacity="0.8" />
            {/* Base / keyboard deck */}
            <path d="M-84,30 L84,30 L108,58 Q110,62 104,62 L-104,62 Q-110,62 -108,58 Z" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1" />
            {/* Keyboard block */}
            <path d="M-68,35 L68,35 L78,48 L-78,48 Z" fill="#050D1C" opacity="0.55" />
            {/* Trackpad */}
            <path d="M-22,52 L22,52 L26,59 L-26,59 Z" fill="#FFFFFF" opacity="0.16" />
          </g>
        )}

        {category === 'earbuds' && (
          <g transform="translate(140, 106)">
            {/* Charging Case */}
            <g transform="translate(28, 6)">
              <path d="M-38,-22 Q-38,-56 0,-56 Q38,-56 38,-22 L38,-14 L-38,-14 Z" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.5" />
              <rect x="-38" y="-18" width="76" height="58" rx="22" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.5" />
              {/* Hinge accent */}
              <rect x="-18" y="-20" width="36" height="5" rx="2.5" fill={accent} />
              {/* Tiny battery dot */}
              <circle cx="0" cy="8" r="2.8" fill={accent} />
              <text x="0" y="25" textAnchor="middle" fill={screen} opacity="0.7" fontSize="8" fontWeight="700" fontFamily="Poppins, sans-serif">
                {detailLabel}
              </text>
            </g>
            {/* Left & Right Earbuds */}
            <g transform="translate(-48, 8) rotate(-14)">
              <ellipse cx="0" cy="-16" rx="16" ry="13" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.3" />
              <rect x="-5" y="-8" width="11" height="44" rx="5.5" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.2" />
              <ellipse cx="-12" cy="-16" rx="6" ry="7" fill={screen} opacity="0.85" />
              <circle cx="4" cy="-15" r="2.5" fill={accent} />
            </g>
            <g transform="translate(-82, 22) rotate(12)">
              <ellipse cx="0" cy="-14" rx="14" ry="12" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.3" />
              <rect x="-5" y="-6" width="10" height="38" rx="5" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.2" />
              <ellipse cx="10" cy="-14" rx="5" ry="6" fill={screen} opacity="0.85" />
              <circle cx="-3" cy="-13" r="2.2" fill={accent} />
            </g>
          </g>
        )}

        {category === 'tvs' && (
          <g transform="translate(140, 102)">
            {/* Subtle ambient glow behind panel */}
            <rect x="-92" y="-56" width="184" height="106" rx="8" fill={accent} opacity="0.22" />
            {/* Stand legs */}
            {variant % 2 === 0 ? (
              <>
                <line x1="-58" y1="50" x2="-74" y2="68" stroke={secondary} strokeWidth="5" strokeLinecap="round" />
                <line x1="58" y1="50" x2="74" y2="68" stroke={secondary} strokeWidth="5" strokeLinecap="round" />
              </>
            ) : (
              <>
                <rect x="-8" y="50" width="16" height="14" fill={secondary} />
                <rect x="-36" y="62" width="72" height="5" rx="2.5" fill={primary} />
              </>
            )}
            {/* Outer frame */}
            <rect x="-96" y="-58" width="192" height="110" rx="5" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.8" />
            {/* Display area */}
            <rect x="-91" y="-53" width="182" height="100" rx="2" fill={`url(#screen-${uid})`} />
            {/* Scenic layered waves inside TV */}
            <path d={`M-91,${12 - (variant % 3) * 10} Q-40,-28 20,6 T91,-14 L91,47 L-91,47 Z`} fill={accent} opacity="0.42" />
            <path d="M-91,26 Q-10,-8 45,22 T91,8 L91,47 L-91,47 Z" fill="#FFFFFF" opacity="0.16" />
            <circle cx={48 - (variant % 4) * 26} cy="-26" r="10" fill={accent} opacity="0.45" />
            {showLabel && (
              <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700" fontFamily="Poppins, sans-serif">
                {detailLabel}
              </text>
            )}
          </g>
        )}

        {category === 'chargers' && (
          <g transform="translate(140, 102)">
            {variant === 3 || variant === 7 ? (
              /* Power bank */
              <g transform="rotate(-6)">
                <rect x="-42" y="-62" width="84" height="124" rx="16" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.8" />
                <rect x="-30" y="-44" width="60" height="32" rx="6" fill="#050D1C" opacity="0.82" />
                <text x="0" y="-23" textAnchor="middle" fill={accent} fontSize="14" fontWeight="700" fontFamily="Poppins, sans-serif">
                  {detailLabel}
                </text>
                <rect x="-24" y="6" width="48" height="3" rx="1.5" fill={accent} opacity="0.6" />
                <circle cx="0" cy="36" r="14" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.7" />
              </g>
            ) : variant === 2 ? (
              /* 3-in-1 magnetic stand */
              <g>
                <ellipse cx="0" cy="52" rx="68" ry="12" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.5" />
                <rect x="-8" y="-18" width="16" height="70" rx="6" fill={`url(#body-${uid})`} />
                <circle cx="0" cy="-22" r="30" fill={`url(#body-${uid})`} stroke={accent} strokeWidth="2.5" />
                <circle cx="0" cy="-22" r="19" fill="none" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="2" />
                <text x="0" y="-18" textAnchor="middle" fill={accent} fontSize="10" fontWeight="700" fontFamily="Poppins, sans-serif">
                  {detailLabel}
                </text>
              </g>
            ) : variant === 4 ? (
              /* Braided cable */
              <g>
                <path d="M-64,46 C-90,-10 -20,-64 18,-36 C56,-8 44,56 72,30" fill="none" stroke={primary} strokeWidth="11" strokeLinecap="round" />
                <path d="M-64,46 C-90,-10 -20,-64 18,-36 C56,-8 44,56 72,30" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
                <rect x="-78" y="34" width="24" height="32" rx="4" fill={secondary} />
                <rect x="62" y="14" width="24" height="32" rx="4" fill={secondary} />
                <text x="0" y="6" textAnchor="middle" fill={primary} fontSize="14" fontWeight="700" fontFamily="Poppins, sans-serif">
                  {detailLabel}
                </text>
              </g>
            ) : (
              /* GaN Fast Adapter / Hub */
              <g transform="rotate(-8)">
                {/* Prongs */}
                <rect x="-24" y="-76" width="9" height="24" rx="2" fill="#94A3B8" />
                <rect x="15" y="-76" width="9" height="24" rx="2" fill="#94A3B8" />
                <rect x="-46" y="-54" width="92" height="106" rx="18" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.8" />
                <rect x="-32" y="-34" width="64" height="4" rx="2" fill={accent} opacity="0.7" />
                <text x="0" y="-2" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="700" fontFamily="Poppins, sans-serif">
                  {detailLabel}
                </text>
                {/* USB-C ports */}
                <rect x="-20" y="22" width="16" height="8" rx="4" fill="#050D1C" stroke={accent} strokeWidth="1" />
                <rect x="4" y="22" width="16" height="8" rx="4" fill="#050D1C" stroke={accent} strokeWidth="1" />
              </g>
            )}
          </g>
        )}

        {category === 'speakers' && (
          <g transform="translate(140, 102)">
            {variant === 1 || variant === 7 ? (
              /* Soundbar */
              <g>
                <rect x="-98" y="-12" width="196" height="34" rx="10" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.5" />
                <rect x="-86" y="-2" width="172" height="14" rx="7" fill="#050D1C" opacity="0.55" />
                <rect x="-34" y="16" width="68" height="3" rx="1.5" fill={accent} />
                {variant === 1 && (
                  <rect x="-56" y="34" width="112" height="32" rx="8" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.2" opacity="0.92" />
                )}
                <text x="0" y="-26" textAnchor="middle" fill={primary} fontSize="13" fontWeight="700" fontFamily="Poppins, sans-serif">
                  {detailLabel}
                </text>
              </g>
            ) : variant === 0 || variant === 5 || variant === 6 ? (
              /* Cylindrical / Tower Speaker */
              <g>
                <rect x="-38" y="-66" width="76" height="136" rx="22" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.6" />
                <ellipse cx="0" cy="-64" rx="36" ry="8" fill={secondary} opacity="0.7" />
                <circle cx="0" cy="-20" r="20" fill="#050D1C" stroke={accent} strokeWidth="2.5" opacity="0.82" />
                <circle cx="0" cy="26" r="24" fill="#050D1C" stroke={accent} strokeWidth="2.5" opacity="0.82" />
                <circle cx="0" cy="26" r="8" fill={accent} opacity="0.8" />
                <text x="0" y="-16" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700" fontFamily="Poppins, sans-serif">
                  {detailLabel}
                </text>
              </g>
            ) : (
              /* Portable / Studio Speaker */
              <g>
                <rect x="-74" y="-42" width="148" height="92" rx="20" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.6" />
                <circle cx="-32" cy="4" r="26" fill="#050D1C" stroke={accent} strokeWidth="2.5" opacity="0.85" />
                <circle cx="-32" cy="4" r="10" fill={accent} opacity="0.65" />
                <circle cx="32" cy="4" r="26" fill="#050D1C" stroke={secondary} strokeWidth="2" opacity="0.85" />
                <circle cx="32" cy="4" r="10" fill={secondary} opacity="0.65" />
                <rect x="-26" y="-54" width="52" height="12" rx="6" fill={secondary} opacity="0.85" />
                <text x="0" y="64" textAnchor="middle" fill={primary} fontSize="11" fontWeight="700" fontFamily="Poppins, sans-serif">
                  {detailLabel}
                </text>
              </g>
            )}
          </g>
        )}

        {category === 'computers' && (
          <g transform="translate(140, 102)">
            {variant === 0 || variant === 3 || variant === 4 || variant === 8 ? (
              /* Gaming / Workstation Tower */
              <g>
                <rect x="-46" y="-68" width="92" height="136" rx="10" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.8" />
                <rect x="-34" y="-56" width="68" height="98" rx="6" fill="#050D1C" opacity="0.72" />
                {/* Cooling fans */}
                <circle cx="-4" cy="-28" r="16" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="18 8" />
                <circle cx="-4" cy="14" r="16" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="18 8" opacity="0.8" />
                <rect x="26" y="-52" width="4" height="90" rx="2" fill={accent} opacity="0.75" />
                <text x="-4" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Poppins, sans-serif">
                  {detailLabel}
                </text>
              </g>
            ) : variant === 2 || variant === 7 ? (
              /* Mini PC / Cube */
              <g>
                <rect x="-56" y="-32" width="112" height="68" rx="18" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.8" />
                <rect x="-42" y="-12" width="84" height="28" rx="8" fill="#050D1C" opacity="0.6" />
                <circle cx="-22" cy="2" r="4" fill={accent} />
                <rect x="6" y="-1" width="24" height="6" rx="3" fill={secondary} />
                <text x="0" y="54" textAnchor="middle" fill={primary} fontSize="12" fontWeight="700" fontFamily="Poppins, sans-serif">
                  {detailLabel}
                </text>
              </g>
            ) : variant === 9 ? (
              /* Keyboard & Mouse Kit */
              <g>
                <rect x="-88" y="-20" width="136" height="58" rx="8" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.6" />
                {[0, 1, 2].map((row) =>
                  [0, 1, 2, 3, 4, 5, 6].map((col) => (
                    <rect
                      key={`${row}-${col}`}
                      x={-78 + col * 17}
                      y={-10 + row * 15}
                      width="12"
                      height="10"
                      rx="2"
                      fill={row === 0 && col === 6 ? accent : '#FFFFFF'}
                      opacity={row === 0 && col === 6 ? 0.9 : 0.65}
                    />
                  ))
                )}
                <ellipse cx="72" cy="14" rx="18" ry="26" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.6" />
                <rect x="70" y="-4" width="4" height="12" rx="2" fill={accent} />
              </g>
            ) : (
              /* All-in-One / Ultrawide Monitor */
              <g>
                <rect x="-12" y="34" width="24" height="24" fill={secondary} />
                <rect x="-42" y="56" width="84" height="6" rx="3" fill={primary} />
                <rect x="-92" y="-56" width="184" height="96" rx="8" fill={`url(#body-${uid})`} stroke={secondary} strokeWidth="1.6" />
                <rect x="-86" y="-50" width="172" height="84" rx="4" fill={`url(#screen-${uid})`} />
                <path d="M-86,10 Q-18,-34 42,6 T86,-12 L86,34 L-86,34 Z" fill={accent} opacity="0.34" />
                <text x="0" y="-4" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Poppins, sans-serif">
                  {detailLabel}
                </text>
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
};
