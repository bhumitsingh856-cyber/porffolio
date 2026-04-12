import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

export const metadata = {
  title: "Bhumit Singh | AI Full Stack Developer — Terminal Portfolio",
  description: "Programmer-themed portfolio of Bhumit Singh — AI Full Stack Developer from Indore. Building intelligent systems with LangChain, RAG Pipelines, and Next.js. Featuring ORION Studio AI, ORBIT, and GenUI projects.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Fira+Code:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#07080f] text-[#e8ecff] overflow-x-hidden crt-scanlines">
      
          <SmoothScroll>
            <CustomCursor />
            {children}
          </SmoothScroll>
      </body>
    </html>
  );
}