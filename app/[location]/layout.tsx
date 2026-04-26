import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "next-weather-app",
  description: "Dashboard for world location",
};

export default function RootLayout({
  children,
  aqi,
  temperature,
  weather,
  wind,
}: Readonly<{
  children: React.ReactNode;
  aqi: React.ReactNode;
  temperature: React.ReactNode;
  weather: React.ReactNode;
  wind: React.ReactNode;
}>) {
  return (
    <div className="wrapper">
      <div className="overlay"></div>
      <Image
        src="/background.png"
       fill
        alt="bg-image"
        className="bg-img object-cover"
      />
      <main className="w-full z-50">
        <div className="container">
          <div className="grid grid-cols-12 gap-y-8 py-16 lg:gap-8 2xl:gap-20 2xl:py-20">
            {children}
            {aqi}
            {temperature}
            {weather}
            {wind}
          </div>
        </div>
      </main>
    </div>
  );
}
