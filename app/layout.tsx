import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/providers/theme-provider"
import { Web3Provider } from "@/providers/web3-provider"
import { AuthProvider } from "@/providers/auth-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ChainMorph - AI-Powered Smart Contract Evolution",
  description: "Self-optimizing smart contracts with AI-driven governance",
  generator: "v0.dev"
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen bg-background antialiased`}>
        <Web3Provider>
          <ThemeProvider defaultTheme="dark">
            <AuthProvider>{children}</AuthProvider>
          </ThemeProvider>
        </Web3Provider>
      </body>
    </html>
  )
}