import './globals.css';

import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Cobra Bird via TinaCMS",
  description: "My Bare-bones Tina Project",
  icons: {
    icon: "/assets/cobra-bird__icon.png",
  },
};

import Link from "next/link";
import React from "react";

import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" 
          integrity="sha512-z3gLpd7yknf1YoNbCzqRKc4qyor8gaKU1qmn+CShxbuBusANI9QpRohGBreCFkKxLhei6S9CQXFEbbKuqLg0DA==" 
          crossOrigin="anonymous" 
          referrerPolicy="no-referrer" 
        />
      </head>
      <body>
        <div class="width-detector"></div>
        <div class="page-container fadeIn">
          <a class="skip-main background-3 hide-for-print" href="#main" rel="nofollow">Skip to main content</a>

          {/* <header>
            <Link href="/">Home</Link>
            {" | "}
            <Link href="/posts">Posts</Link>
          </header> */}

           <Header />

          <div id="main" tabindex="-1"></div>
          <main role="main">
            <div className="template-content">
              {children}
            </div>
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}
