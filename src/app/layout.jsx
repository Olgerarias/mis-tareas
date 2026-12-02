import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TareasProvider } from "@/context/TareasContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Mis Tareas",
  description: "Aplicación de lista de tareas hecha con Next.js, Context y Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-100 text-slate-900 flex flex-col">
        <TareasProvider>{children}</TareasProvider>
      </body>
    </html>
  );
}
