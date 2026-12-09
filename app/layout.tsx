import type { Metadata } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toast"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: {
    default: "FixMate | Smart Device & Home Appliance Repair",
    template: "%s | FixMate",
  },
  description:
    "Book verified technicians for smartphone, laptop, AC, refrigerator, TV, washing machine and electrical repairs. Track every job and pay only after the work is done.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", "font-sans")}
    >
      <body>
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
