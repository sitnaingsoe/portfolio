import React from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import CodeIcon from "@mui/icons-material/Code";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SectionHeader from "@/components/SectionHeader";
import { skillGroups } from "@/data/portfolio";

const groupIcons: Record<string, React.ReactNode> = {
  frontend: <CodeIcon fontSize="small" />,
  backend: <StorageOutlinedIcon fontSize="small" />,
  tools: <BuildOutlinedIcon fontSize="small" />,
  learning: <AutoAwesomeOutlinedIcon fontSize="small" />,
};

interface SkillsSectionProps {
  compact?: boolean;
}

export default function SkillsSection({ compact = false }: SkillsSectionProps) {
  const theme = useTheme();

  return (
    <Box
      id="skills"
      sx={{
        py: { xs: 7, md: 10 },
        bgcolor:
          theme.palette.mode === "dark"
            ? alpha("#0f172a", 0.45)
            : alpha("#f1f5f9", 0.7),
        borderBottom: compact ? `1px solid ${theme.palette.divider}` : "none",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "flex-end" }}
          spacing={3}
          sx={{ mb: 4 }}
        >
          <Box>
            <SectionHeader
              eyebrow="Technical Toolkit"
              title="Skills & Technologies"
              subtitle="Languages, frameworks, databases, and engineering tools I use across the stack."
            />
          </Box>

          {compact && (
            <Button
              component={Link}
              href="/skill"
              variant="text"
              endIcon={<ArrowForwardIcon />}
              sx={{ alignSelf: { xs: "flex-start", md: "center" }, mb: { xs: 1, md: 4 } }}
            >
              Open Skills Page
            </Button>
          )}
        </Stack>

        <Grid container spacing={3}>
          {skillGroups.map((group) => (
            <Grid item xs={12} md={6} key={group.id}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: 2,
                        display: "grid",
                        placeItems: "center",
                        bgcolor: alpha(theme.palette.primary.main, 0.12),
                        color: "primary.main",
                      }}
                    >
                      {groupIcons[group.id] ?? <CodeIcon fontSize="small" />}
                    </Box>
                    <Box>
                      <Typography variant="h6" fontWeight={700} lineHeight={1.25}>
                        {group.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {group.subtitle}
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 2.5 }}>
                    {group.items.map((item) => (
                      <Chip
                        key={item}
                        label={item}
                        color={group.variant === "accent" ? "primary" : "default"}
                        variant={group.variant === "outlined" || group.variant === "accent" ? "outlined" : "filled"}
                        sx={{
                          fontWeight: 500,
                          ...(group.variant === "filled" && {
                            bgcolor:
                              theme.palette.mode === "dark"
                                ? alpha("#94a3b8", 0.12)
                                : alpha("#0f172a", 0.06),
                          }),
                        }}
                      />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
