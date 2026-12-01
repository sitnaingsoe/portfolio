import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeaderProps) {
  return (
    <Box
      sx={{
        mb: { xs: 4, md: 5 },
        textAlign: align,
        maxWidth: align === "center" ? 680 : 720,
        mx: align === "center" ? "auto" : 0,
      }}
    >
      <Typography
        variant="caption"
        sx={{
          color: "primary.main",
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          display: "block",
          mb: 1,
        }}
      >
        {eyebrow}
      </Typography>
      <Typography variant="h3" sx={{ fontSize: { xs: "1.85rem", md: "2.35rem" }, mb: subtitle ? 1.5 : 0 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
