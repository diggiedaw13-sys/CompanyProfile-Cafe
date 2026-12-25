import React from "react";

export function KalaLogoMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer refined architectural arch */}
      <path
        d="M8 33V18C8 11.3726 13.3726 6 20 6C26.6274 6 32 11.3726 32 18V33"
        stroke="#D49B6A"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Minimalist geometric coffee bean inside arch */}
      <ellipse
        cx="20"
        cy="20.5"
        rx="6.2"
        ry="8.8"
        stroke="#F4EFEA"
        strokeWidth="1.5"
      />
      {/* S-curve coffee bean center crease */}
      <path
        d="M20.8 12.1C18.3 15.2 21.7 24.8 19.2 28.9"
        stroke="#D49B6A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Subtle baseline */}
      <path
        d="M6 33H34"
        stroke="rgba(244, 239, 234, 0.35)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TopographicContourBg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="#F4EFEA" strokeWidth="1" strokeOpacity="0.065">
        <path d="M-60 110 C 90 40, 210 180, 380 120 C 540 60, 650 10, 860 95" />
        <path d="M-80 170 C 110 95, 220 235, 405 165 C 580 95, 675 55, 875 150" />
        <path d="M-70 235 C 120 155, 240 295, 430 220 C 615 145, 700 125, 880 215" />
        <path d="M-50 310 C 145 230, 265 360, 455 290 C 640 220, 725 200, 885 285" />
        <path d="M-60 390 C 155 315, 285 435, 480 360 C 660 290, 745 285, 890 365" />
        <path d="M-50 475 C 165 405, 310 515, 505 445 C 680 380, 760 375, 895 450" />
        <path d="M-40 560 C 185 495, 330 590, 535 525 C 700 470, 775 465, 895 540" />
        <path d="M-30 645 C 195 585, 355 665, 560 610 C 715 565, 795 555, 900 620" />
        {/* Concentric highland peak contour loops */}
        <path d="M510 140 C 570 90, 680 105, 710 175 C 740 245, 670 315, 590 310 C 505 305, 455 190, 510 140 Z" />
        <path d="M545 168 C 585 135, 655 145, 675 190 C 695 235, 645 278, 595 274 C 540 270, 510 198, 545 168 Z" />
        <path d="M582 195 C 605 178, 636 184, 645 206 C 655 228, 630 248, 604 245 C 578 242, 562 210, 582 195 Z" />
        {/* Secondary lower ridge contour */}
        <path d="M120 430 C 195 385, 295 410, 320 480 C 345 550, 265 615, 180 600 C 95 585, 60 470, 120 430 Z" />
        <path d="M155 460 C 205 432, 268 448, 282 492 C 296 536, 245 574, 192 565 C 138 555, 115 485, 155 460 Z" />
      </g>
    </svg>
  );
}
