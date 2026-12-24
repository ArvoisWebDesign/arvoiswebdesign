"use client"

import { useEffect, useState } from "react"
import { MeshGradient } from "@paper-design/shaders-react"

export default function BackgroundMeshGradient() {
    const [speed, setSpeed] = useState(1)

    useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)")
        const updateSpeed = () => setSpeed(media.matches ? 0 : 0.60)

        updateSpeed()
        media.addEventListener("change", updateSpeed)
        return () => media.removeEventListener("change", updateSpeed)
    }, [])

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#001020]"
        >
            <MeshGradient
                className="absolute inset-0"
                width="100%"
                height="100%"
                colors={[
                    "#00010d",
                    "#010d26",
                    "#163040",
                    "#9b5ce6",
                    "#262626",
                    "#f2f2f2"
                ]}
                distortion={0.80}
                swirl={0.10}
                speed={speed}
                scale={1}
                grainMixer={0.01}
                grainOverlay={0.03}
                fit="cover"
            />
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(to bottom, rgba(0,16,32,0.96) 0%, rgba(0,16,32,0.45) 24%, transparent 48%)",
                }}
            />
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(circle at 50% 48%, transparent 0%, rgba(16,32,48,0.12) 48%, rgba(0,16,32,0.58) 100%)",
                }}
            />
        </div>
    )
}