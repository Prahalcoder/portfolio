import React from 'react';

export default function JapaneseLandscape() {
    return (
        <div className="landscape-watermark" aria-hidden="true">
            {/* 
        Ultra-Wide SVG Landscape 
        Uses purely scalable vector math for Mount Fuji and a Japanese Castle
      */}
            <svg
                viewBox="0 0 1440 400"
                preserveAspectRatio="xMidYMax slice"
                xmlns="http://www.w3.org/2000/svg"
                className="japanese-svg"
            >
                {/* Sky/Atmosphere Gradient (Subtle depth) */}
                <defs>
                    <linearGradient id="fujiGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--text-tertiary)" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="var(--bg-primary)" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="landGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--text-secondary)" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="var(--text-tertiary)" stopOpacity="0.8" />
                    </linearGradient>
                </defs>

                {/* 
          1. Mount Fuji (Background)
        */}
                <g className="fuji-group">
                    {/* Main Mountain Body */}
                    <path
                        d="M 200 400 Q 550 400 650 150 Q 720 30 790 150 Q 890 400 1240 400 Z"
                        fill="url(#fujiGradient)"
                    />
                    {/* Snow Cap Region */}
                    <path
                        d="M 650 150 Q 720 30 790 150 Q 810 200 790 220 Q 740 190 720 230 Q 700 190 650 220 Q 630 200 650 150 Z"
                        fill="var(--bg-card)"
                        opacity="0.9"
                    />
                    {/* Subtle Mountain Ridges/Crevices */}
                    <path d="M 720 130 L 720 200 M 680 140 L 690 180 M 760 140 L 750 180" stroke="var(--bg-primary)" strokeWidth="2" fill="none" opacity="0.4" />
                </g>

                {/* 
          2. Mid-Ground Rolling Hills 
        */}
                <g className="hills-group">
                    {/* Back Hill Right */}
                    <path d="M 800 400 Q 1100 280 1440 320 L 1440 400 Z" fill="url(#landGradient)" opacity="0.5" />
                    {/* Back Hill Left */}
                    <path d="M -100 400 Q 200 300 500 400 Z" fill="url(#landGradient)" opacity="0.6" />

                    {/* Fore Hill (Foundation for Castle) */}
                    <path d="M 150 400 Q 400 250 800 400 Z" fill="var(--text-tertiary)" opacity="0.7" />
                </g>

                {/* 
          3. Traditional Japanese Castle / Temple (Foreground Left)
        */}
                <g className="castle-group" transform="translate(200, 260) scale(0.8)">
                    {/* Base Foundation */}
                    <path d="M -40 140 L 40 140 L 50 180 L -50 180 Z" fill="var(--text-primary)" />
                    <path d="M -30 180 L 30 180 L 35 220 L -35 220 Z" fill="var(--text-secondary)" />

                    {/* First Tier Building */}
                    <rect x="-35" y="100" width="70" height="40" fill="var(--bg-primary)" />
                    {/* Vertical Pillars */}
                    <rect x="-30" y="100" width="4" height="40" fill="var(--text-primary)" />
                    <rect x="-10" y="100" width="4" height="40" fill="var(--text-primary)" />
                    <rect x="6" y="100" width="4" height="40" fill="var(--text-primary)" />
                    <rect x="26" y="100" width="4" height="40" fill="var(--text-primary)" />
                    {/* First Tier Roof */}
                    <path d="M -60 110 Q -40 90 0 85 Q 40 90 60 110 L 50 110 Q 30 95 0 95 Q -30 95 -50 110 Z" fill="var(--text-primary)" />

                    {/* Second Tier Building */}
                    <rect x="-25" y="60" width="50" height="35" fill="var(--bg-primary)" />
                    {/* Vertical Pillars */}
                    <rect x="-20" y="60" width="4" height="35" fill="var(--text-primary)" />
                    <rect x="0" y="60" width="4" height="35" fill="var(--text-primary)" />
                    <rect x="16" y="60" width="4" height="35" fill="var(--text-primary)" />
                    {/* Second Tier Roof */}
                    <path d="M -50 70 Q -30 50 0 45 Q 30 50 50 70 L 40 70 Q 20 55 0 55 Q -20 55 -40 70 Z" fill="var(--text-primary)" />

                    {/* Third Tier Building */}
                    <rect x="-15" y="25" width="30" height="30" fill="var(--bg-primary)" />
                    {/* Vertical Pillars */}
                    <rect x="-10" y="25" width="4" height="30" fill="var(--text-primary)" />
                    <rect x="6" y="25" width="4" height="30" fill="var(--text-primary)" />
                    {/* Third Tier Roof (Peak) */}
                    <path d="M -35 35 Q -20 15 0 10 Q 20 15 35 35 L 25 35 Q 15 20 0 20 Q -15 20 -25 35 Z" fill="var(--text-primary)" />

                    {/* Roof Spire (Sorin) */}
                    <line x1="0" y1="10" x2="0" y2="-20" stroke="var(--text-primary)" strokeWidth="3" />
                    <line x1="-5" y1="-5" x2="5" y2="-5" stroke="var(--text-primary)" strokeWidth="2" />
                    <line x1="-5" y1="-10" x2="5" y2="-10" stroke="var(--text-primary)" strokeWidth="2" />
                    <line x1="-5" y1="-15" x2="5" y2="-15" stroke="var(--text-primary)" strokeWidth="2" />
                </g>

                {/* 
          4. Water Reflection (Right side lake)
        */}
                <g opacity="0.1">
                    <ellipse cx="1150" cy="380" rx="100" ry="5" fill="var(--text-primary)" />
                    <ellipse cx="1150" cy="385" rx="80" ry="3" fill="var(--text-primary)" />
                    <ellipse cx="1150" cy="390" rx="50" ry="2" fill="var(--text-primary)" />
                </g>

                {/* 
          5. Floating Torii Gate (Foreground Right)
        */}
                <g className="torii-group" transform="translate(1150, 220) scale(1)">
                    {/* Left Pillar */}
                    <rect x="-50" y="0" width="12" height="150" fill="var(--text-primary)" />
                    <path d="M -54 130 L -36 130 L -38 150 L -52 150 Z" fill="var(--text-secondary)" />

                    {/* Right Pillar */}
                    <rect x="38" y="0" width="12" height="150" fill="var(--text-primary)" />
                    <path d="M 34 130 L 52 130 L 50 150 L 36 150 Z" fill="var(--text-secondary)" />

                    {/* Bottom Tie Beam (Nuki) */}
                    <rect x="-65" y="50" width="130" height="10" fill="var(--text-primary)" />
                    {/* Wedges for Nuki */}
                    <rect x="-60" y="47" width="5" height="16" fill="var(--text-secondary)" />
                    <rect x="55" y="47" width="5" height="16" fill="var(--text-secondary)" />

                    {/* Top Cross Beam (Kasagi & Shimaki) */}
                    <path d="M -75 0 Q 0 -10 75 0 L 70 15 L -70 15 Z" fill="var(--text-primary)" />
                    <path d="M -70 12 L 70 12 L 68 25 L -68 25 Z" fill="var(--text-secondary)" />

                    {/* Center Strut (Gakuzuka) */}
                    <rect x="-6" y="25" width="12" height="25" fill="var(--text-primary)" />
                </g>

                {/* 
          4. Subtle Birds Floating (Adding Life)
        */}
                <g stroke="var(--text-primary)" strokeWidth="1.5" fill="none" opacity="0.6">
                    <path d="M 400 80 Q 410 70 420 80 Q 410 75 400 80" />
                    <path d="M 425 70 Q 435 60 445 70 Q 435 65 425 70" />
                    <path d="M 380 60 Q 390 50 400 60 Q 390 55 380 60" />
                </g>

            </svg>
        </div>
    );
}
