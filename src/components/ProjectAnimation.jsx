import React from 'react';

export default function ProjectAnimation({ title }) {
    if (title.includes('HeartWise')) {
        return (
            <div className="project-svg-container heartwise">
                {/* We use viewBox 0 0 200 40 to only show ONE heartbeat width */}
                <svg viewBox="0 0 200 40" className="ecg-line" preserveAspectRatio="none">
                    <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255, 0, 0, 0.1)" strokeWidth="0.5" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />

                    <g>
                        {/* Native SVG translation uses viewBox units, ensuring mathematical perfection */}
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            from="0 0"
                            to="-200 0"
                            dur="1.8s"
                            repeatCount="indefinite"
                        />
                        {/* Path contains TWO full heartbeats (0-200 and 200-400) to allow looping */}
                        <path
                            d="M 0 20 L 40 20 L 45 15 L 50 25 L 55 5 L 60 35 L 65 20 L 120 20 L 125 10 L 130 30 L 135 20 L 200 20 L 240 20 L 245 15 L 250 25 L 255 5 L 260 35 L 265 20 L 320 20 L 325 10 L 330 30 L 335 20 L 400 20"
                            fill="none"
                            stroke="var(--accent)"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                            filter="drop-shadow(0 0 2px var(--accent))"
                        />
                    </g>
                </svg>
            </div>
        );
    }

    if (title.includes('Glaucoma')) {
        return (
            <div className="project-svg-container glaucoma">
                <svg viewBox="0 0 100 40" className="eye-scan">
                    <path d="M 20 20 Q 50 5 80 20 Q 50 35 20 20 Z" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />
                    <circle cx="50" cy="20" r="6" fill="var(--text-secondary)" opacity="0.5" />

                    <line x1="20" y1="5" x2="20" y2="35" stroke="var(--accent)" strokeWidth="2.5" opacity="0.8" filter="drop-shadow(0 0 2px var(--accent))">
                        {/* Native SVG Ping-Pong Animation */}
                        <animate attributeName="x1" values="20;80;20" dur="3s" repeatCount="indefinite" />
                        <animate attributeName="x2" values="20;80;20" dur="3s" repeatCount="indefinite" />
                    </line>
                </svg>
            </div>
        );
    }

    if (title.includes('BioCount')) {
        return (
            <div className="project-svg-container biocount">
                <svg viewBox="0 0 100 40" className="plankton-scan">
                    {/* Drifting particle 1 + tracked box */}
                    <g>
                        <animateTransform attributeName="transform" type="translate" values="0 0; 15 -5; 0 0" dur="4s" repeatCount="indefinite" />
                        <circle cx="25" cy="15" r="2" fill="var(--text-secondary)" />
                        <rect x="21" y="11" width="8" height="8" fill="none" stroke="var(--accent)" strokeWidth="0.8">
                            <animate attributeName="opacity" values="0;1;1;0;0" dur="4s" repeatCount="indefinite" />
                        </rect>
                    </g>

                    {/* Drifting particle 2 + tracked box */}
                    <g>
                        <animateTransform attributeName="transform" type="translate" values="0 0; -10 -10; 0 0" dur="5s" repeatCount="indefinite" />
                        <circle cx="70" cy="25" r="1.5" fill="var(--text-tertiary)" />
                        <rect x="66" y="21" width="8" height="8" fill="none" stroke="var(--accent)" strokeWidth="0.8">
                            <animate attributeName="opacity" values="0;0;1;1;0" dur="5s" repeatCount="indefinite" />
                        </rect>
                    </g>

                    {/* Drifting particle 3 + tracked box */}
                    <g>
                        <animateTransform attributeName="transform" type="translate" values="0 0; 10 10; 0 0" dur="3.5s" repeatCount="indefinite" />
                        <circle cx="45" cy="10" r="2.5" fill="var(--accent)" />
                        <rect x="41" y="6" width="8" height="8" fill="none" stroke="var(--text-secondary)" strokeWidth="0.8">
                            <animate attributeName="opacity" values="1;1;0;0;1" dur="3.5s" repeatCount="indefinite" />
                        </rect>
                    </g>
                </svg>
            </div>
        );
    }

    if (title.includes('Mediscan')) {
        return (
            <div className="project-svg-container mediscan">
                <svg viewBox="0 0 100 40" className="neural-cross">
                    <path d="M 45 10 L 55 10 L 55 15 L 60 15 L 60 25 L 55 25 L 55 30 L 45 30 L 45 25 L 40 25 L 40 15 L 45 15 Z" fill="none" stroke="var(--text-secondary)" strokeWidth="1">
                        <animate attributeName="opacity" values="0.2;0.5;0.2" dur="4s" repeatCount="indefinite" />
                    </path>

                    <g>
                        <circle cx="50" cy="20" r="3" fill="var(--accent)">
                            <animate attributeName="r" values="3;4.5;3" dur="2s" repeatCount="indefinite" />
                        </circle>
                        <circle cx="40" cy="20" r="1.5" fill="var(--accent)">
                            <animate attributeName="r" values="1.5;2.5;1.5" dur="2s" begin="0.5s" repeatCount="indefinite" />
                        </circle>
                        <circle cx="60" cy="20" r="1.5" fill="var(--accent)">
                            <animate attributeName="r" values="1.5;2.5;1.5" dur="2s" begin="1s" repeatCount="indefinite" />
                        </circle>
                        <circle cx="50" cy="10" r="1.5" fill="var(--accent)">
                            <animate attributeName="r" values="1.5;2.5;1.5" dur="2s" begin="1.5s" repeatCount="indefinite" />
                        </circle>

                        <line x1="40" y1="20" x2="50" y2="20" stroke="var(--accent)" strokeWidth="0.5">
                            <animate attributeName="opacity" values="0.2;1;0.2" dur="2s" repeatCount="indefinite" />
                        </line>
                        <line x1="60" y1="20" x2="50" y2="20" stroke="var(--accent)" strokeWidth="0.5">
                            <animate attributeName="opacity" values="0.2;1;0.2" dur="2s" begin="0.5s" repeatCount="indefinite" />
                        </line>
                        <line x1="50" y1="10" x2="50" y2="20" stroke="var(--accent)" strokeWidth="0.5">
                            <animate attributeName="opacity" values="0.2;1;0.2" dur="2s" begin="1s" repeatCount="indefinite" />
                        </line>
                    </g>
                </svg>
            </div>
        );
    }

    return null;
}
