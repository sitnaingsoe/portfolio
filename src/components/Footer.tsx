import React from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import GitHubIcon from "@mui/icons-material/GitHub";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { profile } from "@/data/portfolio";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skill" },
  { label: "Projects", href: "/project" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const theme = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Box
      component="footer"
      sx={{
        borderTop: `1px solid ${theme.palette.divider}`,
        py: { xs: 4, md: 5 },
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "center" }}
        >
          <Box>
            <Typography variant="subtitle1" fontWeight={700}>
              {profile.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {profile.role} · Built with Next.js, TypeScript & Material UI
            </Typography>
          </Box>

          <Stack direction="row" spacing={2.5} flexWrap="wrap" useFlexGap>
            {footerLinks.map((link) => (
              <Typography
                key={link.href}
                component={Link}
                href={link.href}
                variant="body2"
                color="text.secondary"
                sx={{
                  textDecoration: "none",
                  transition: "color 0.2s",
                  "&:hover": { color: "primary.main" },
                }}
              >
                {link.label}
              </Typography>
            ))}
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Tooltip title="GitHub">
              <IconButton
                component="a"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                size="small"
                sx={{ border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}
              >
                <GitHubIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="Email">
              <IconButton
                component="a"
                href={`mailto:${profile.email}`}
                aria-label="Send email"
                size="small"
                sx={{ border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}
              >
                <EmailOutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="Back to top">
              <IconButton
                onClick={scrollToTop}
                aria-label="Scroll back to top"
                size="small"
                sx={{ border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}
              >
                <KeyboardArrowUpIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>

        <Divider sx={{ my: 3 }} />

        <Typography variant="caption" color="text.secondary" display="block">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
