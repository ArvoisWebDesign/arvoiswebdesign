import { Analytics } from "@vercel/analytics/react"

import "./globals.css"

import React from "react"

import type { Metadata, Viewport } from "next"
import { Montserrat, Inter } from "next/font/google"

import BackgroundMeshGradient from "./(components)/BackgroundMeshGradient"
import Header from "./(components)/header"
import Footer from "./(components)/footer"

import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const importedFont = Montserrat({
    subsets: ["latin"],
    display: "swap"
})

export const metadata:Metadata = {
    title: "Arvois Webdesign",
    description: "Développeur web fullstack",
    referrer: "origin-when-cross-origin",
    keywords: ["Freelance", "Webmaster", "Webdesigner", "Développeur", "Application", "ASP.NET", "NextJS", "dotnet"],
    authors: [{ name: "Arvois Webdesign", url: "https://github.com/ArvoisWebDesign" }],
    creator: "Arvois Webdesign",
    publisher: "Arvois Webdesign",
    icons: {
        icon: "/favicon.ico",
        shortcut: "/icon-128x128.png",
        apple: "/icon-128x128.png",
        other: [
            {
                rel: "apple-touch-icon-precomposed",
                url: "/icon-128x128.png"
            }
        ]
    },
    openGraph: {
        title: "Arvois Webdesign",
        description: "Développeur web fullstack",
        publishedTime: new Date().toDateString(),
        authors: ["Arvois Webdesign"]
    },
    twitter: {
        card: "summary_large_image",
        title: "Arvois Webdesign",
        description: "Développeur web fullstack",
        creator: "@slvv808",
        images: ["https://arvoiswebdesign.vercel.app/opengraph-image.webp"]
    },
    robots: {
        index: true,
        follow: true,
        nocache: true,
        googleBot: {
            index: true,
            follow: true,
            noimageindex: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1
        }
    }
}

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1
}

export default function RootLayout({ children } : { children: React.ReactNode }) {
    return (
        <html lang="fr" className={cn(importedFont.className, "dark", "font-sans", inter.variable)}>
            
            <body>
                <Header />
                
                <main className="absolute z-40 w-full h-full pt-24 flex flex-col">
                    <div className="p-8 grow">
                        {children}
                    </div>

                    <Footer />
                </main>
                
                <BackgroundMeshGradient />

                <Analytics />
            </body>
        </html>
    )
}