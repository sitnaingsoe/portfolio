import React from "react";
import Link from "next/link";
import Image from "next/image";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import GitHubIcon from "@mui/icons-material/GitHub";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import TerminalOutlinedIcon from "@mui/icons-material/TerminalOutlined";
import { profile } from "@/data/portfolio";

const coreStack = ["React", "Next.js", "TypeScript", "Material UI", "Node.js", "PostgreSQL"];

export default function HeroSection() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        pt: { xs: 7, md: 11 },
        pb: { xs: 8, md: 12 },
        borderBottom: `1px solid ${theme.palette.divider}`,
        background: isDark
          ? `radial-gradient(circle at 18% 20%, ${alpha(theme.palette.primary.main, 0.14)}, transparent 42%), radial-gradient(circle at 85% 30%, ${alpha(theme.palette.secondary.main, 0.12)}, transparent 40%)`
          : `radial-gradient(circle at 18% 20%, ${alpha(theme.palette.primary.main, 0.09)}, transparent 42%), radial-gradient(circle at 85% 30%, ${alpha(theme.palette.secondary.main, 0.08)}, transparent 40%)`,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 7 }} alignItems="center">
          {/* Left: Narrative & Actions */}
          <Grid item xs={12} md={7}>
            <Stack spacing={3} alignItems={{ xs: "center", md: "flex-start" }} textAlign={{ xs: "center", md: "left" }}>
              {/* Availability Badge */}
              <Chip
                icon={
                  <Box
                    component="span"
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "#10b981",
                      ml: 1,
                      boxShadow: "0 0 0 3px rgba(16, 185, 129, 0.2)",
                    }}
                  />
                }
                label={profile.availability}
                size="small"
                sx={{
                  px: 0.5,
                  py: 2,
                  borderRadius: 999,
                  bgcolor: alpha(theme.palette.primary.main, 0.08),
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.22)}`,
                  color: "text.primary",
                  fontWeight: 500,
                }}
              />

              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{
                    color: "primary.main",
                    fontWeight: 700,
                    mb: 1,
                    letterSpacing: "0.02em",
                  }}
                >
                  {profile.name} · {profile.role}
                </Typography>

                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: "2.25rem", sm: "2.9rem", md: "3.4rem" },
                    mb: 2.25,
                  }}
                >
                  {profile.headline}
                </Typography>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    fontSize: { xs: "1rem", md: "1.125rem" },
                    lineHeight: 1.75,
                    maxWidth: 600,
                    mx: { xs: "auto", md: 0 },
                  }}
                >
                  {profile.subheadline}
                </Typography>
              </Box>

              {/* Primary CTAs */}
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{ width: { xs: "100%", sm: "auto" } }}
              >
                <Button
                  component={Link}
                  href="#projects"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                >
                  Explore Projects
                </Button>

                <Button
                  component={Link}
                  href="/contact"
                  variant="outlined"
                  size="large"
                  startIcon={<MailOutlineIcon />}
                  sx={{
                    borderColor: theme.palette.divider,
                    color: "text.primary",
                    "&:hover": {
                      borderColor: "primary.main",
                      bgcolor: alpha(theme.palette.primary.main, 0.06),
                    },
                  }}
                >
                  Contact Me
                </Button>

                <Button
                  component="a"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="text"
                  size="large"
                  startIcon={<GitHubIcon />}
                  sx={{ color: "text.secondary" }}
                >
                  GitHub
                </Button>
              </Stack>

              {/* Core Stack Strip */}
              <Box sx={{ pt: 1, width: "100%" }}>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: "block", mb: 1.25, textTransform: "uppercase", letterSpacing: "0.08em" }}
                >
                  Core Stack
                </Typography>
                <Stack
                  direction="row"
                  spacing={1}
                  flexWrap="wrap"
                  useFlexGap
                  justifyContent={{ xs: "center", md: "flex-start" }}
                >
                  {coreStack.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      size="small"
                      variant="outlined"
                      sx={{
                        borderColor: theme.palette.divider,
                        bgcolor: alpha(theme.palette.background.paper, 0.6),
                        fontSize: "0.78rem",
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Grid>

          {/* Right: Portrait Card */}
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                position: "relative",
                maxWidth: 390,
                mx: "auto",
              }}
            >
              {/* Soft backdrop glow */}
              <Box
                sx={{
                  position: "absolute",
                  inset: -12,
                  borderRadius: 5,
                  background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.25)}, ${alpha(theme.palette.secondary.main, 0.22)})`,
                  filter: "blur(24px)",
                  opacity: 0.7,
                  zIndex: 0,
                }}
              />

              <Box
                sx={{
                  position: "relative",
                  zIndex: 1,
                  p: 1.5,
                  borderRadius: 4,
                  bgcolor: "background.paper",
                  border: `1px solid ${theme.palette.divider}`,
                  boxShadow: isDark
                    ? "0 20px 50px rgba(0,0,0,0.45)"
                    : "0 20px 50px rgba(15,23,42,0.1)",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "4 / 4.6",
                    borderRadius: 3,
                    overflow: "hidden",
                    bgcolor: "background.default",
                  }}
                >
                  <Image
                    src={profile.avatar}
                    alt={`${profile.name} portrait`}
                    fill
                    priority
                    sizes="(max-width: 900px) 90vw, 390px"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                </Box>

                {/* Bottom card caption */}
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{ pt: 1.75, pb: 0.5, px: 1 }}
                >
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: 2,
                        display: "grid",
                        placeItems: "center",
                        bgcolor: alpha(theme.palette.primary.main, 0.12),
                        color: "primary.main",
                      }}
                    >
                      <TerminalOutlinedIcon fontSize="small" />
                    </Box>
                    <Box>
                      <Typography variant="body2" fontWeight={700} lineHeight={1.2}>
                        Full-Stack Engineer
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        React · Next.js · SQL
                      </Typography>
                    </Box>
                  </Stack>

                  <Chip
                    label="6 Projects"
                    size="small"
                    color="primary"
                    variant="outlined"
                    sx={{ fontWeight: 600 }}
                  />
                </Stack>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
