import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Origin Academy",
  description: "Free university courses taught by DIU students.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600&family=Sora:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <footer>
          <div className="wrap foot">
            <div>
              <h3>Origin Academy</h3>
              <p>Video lessons by students, for students.</p>
            </div>
            <div>
              <h4>Explore</h4>
              <a href="/#courses">Courses</a>
              <a href="/#about">About</a>
              <a href="/register">Create account</a>
            </div>
            <div>
              <h4>Contact</h4>
              <a href="tel:01408977801">01408977801</a>
              <a href="tel:01613805381">01613805381</a>
              <a href="mailto:origin.academy@gmail.com">
                origin.academy@gmail.com
              </a>
            </div>
          </div>
          <br />
          <div className="wrap copy">
            <p>© {new Date().getFullYear()} Origin Academy</p>
            <p> Founded by MD Siam Parvez and KM Adnan Samin.</p>
            <br />
            <p>
              Powered by{" "}
              <a
                href="https://origin-softwares.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong>Origin Software</strong>
              </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
