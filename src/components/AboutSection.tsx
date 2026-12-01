import React from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArchitectureOutlinedIcon from "@mui/icons-material/ArchitectureOutlined";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import SectionHeader from "@/components/SectionHeader";
import { aboutContent } from "@/data/portfolio";

const principleIcons = [
  <ArchitectureOutlinedIcon key="arch" fontSize="small" />,
  <DevicesOutlinedIcon key="ui" fontSize="small" />,
  <LayersOutlinedIcon key="full" fontSize="small" />,
];

interface AboutSectionProps {
  compact?: boolean;
}

export default function AboutSection({ compact = false }: AboutSectionProps) {
  const theme = useTheme();

  return (
    <Box
      id="about"
      sx={{
        py: { xs: 7, md: 10 },
        borderBottom: compact ? `1px solid ${theme.palette.divider}` : "none",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="flex-start">
          {/* Left: Narrative */}
          <Grid item xs={12} md={6}>
            <SectionHeader
              eyebrow="Background"
              title="About Me"
              subtitle={aboutContent.intro}
            />

            <Stack spacing={2.25}>
              {aboutContent.paragraphs.map((paragraph, idx) => (
                <Typography key={idx} variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                  {paragraph}
                </Typography>
              ))}
            </Stack>

            <Stack direction="row" spacing={1.5} sx={{ mt: 4 }}>
              <Button component={Link} href="/project" variant="contained" endIcon={<ArrowForwardIcon />}>
                Browse Projects
              </Button>
              {compact && (
                <Button component={Link} href="/about" variant="outlined">
                  Full About Page
                </Button>
              )}
            </Stack>
          </Grid>

          {/* Right: Engineering Principles */}
          <Grid item xs={12} md={6}>
            <Stack spacing={2.5}>
              {aboutContent.principles.map((principle, idx) => (
                <Card key={principle.title}>
                  <CardContent sx={{ p: 3 }}>
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          flexShrink: 0,
                          borderRadius: 2.5,
                          display: "grid",
                          placeItems: "center",
                          bgcolor: alpha(theme.palette.primary.main, 0.12),
                          color: "primary.main",
                        }}
                      >
                        {principleIcons[idx]}
                      </Box>
                      <Box>
                        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                          {principle.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                          {principle.description}
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
