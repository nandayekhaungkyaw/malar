import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google"


import "../style/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata = {
  title: "Malar",
  description: "My app"
}
const jetbrainsMono = JetBrains_Mono({subsets:['latin'],variable:'--font-mono'})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontSans.variable, "font-mono", jetbrainsMono.variable)}
    >
      <body>
       <ThemeProvider
  attribute="class"
 defaultTheme="dark"
  enableSystem={false}
>
  {children}
   <Toaster  richColors />
</ThemeProvider>
      </body>
    </html>
  )
}
