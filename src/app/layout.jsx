import { Geist, Geist_Mono } from "next/font/google";
import "./global.css";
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
  description: "Aplicación de lista de tareas hecha con Next.js y Context",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <TareasProvider>{children}</TareasProvider>
      </body>
    </html>
  );
}
