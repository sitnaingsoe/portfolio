import React from "react";
import Head from "next/head";
import Box from "@mui/material/Box";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { profile } from "@/data/portfolio";

interface PageShellProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
}

export default function PageShell({
  title,
  description = profile.subheadline,
  children,
}: PageShellProps) {
  const fullTitle = title ? `${title} | ${profile.name}` : `${profile.name} — ${profile.role}`;

  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
      </Head>

      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          bgcolor: "background.default",
          color: "text.primary",
        }}
      >
        <Navbar />
        <Box component="main" sx={{ flexGrow: 1 }}>
          {children}
        </Box>
        <Footer />
      </Box>
    </>
  );
}
