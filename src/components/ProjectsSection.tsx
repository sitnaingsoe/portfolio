import React, { useMemo, useState } from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import { alpha, useTheme } from "@mui/material/styles";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SectionHeader from "@/components/SectionHeader";
import ProjectCard from "@/components/ProjectCard";
import ProjectDialog from "@/components/ProjectDialog";
import { ProjectCategory, ProjectItem, projects } from "@/data/portfolio";

const categories: ProjectCategory[] = ["All", "Full-Stack", "Backend & Systems", "Frontend"];

interface ProjectsSectionProps {
  compact?: boolean;
}

export default function ProjectsSection({ compact = false }: ProjectsSectionProps) {
  const theme = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(() => {
    if (selectedCategory === "All") {
      return projects;
    }
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <Box
      id="projects"
      sx={{
        py: { xs: 7, md: 10 },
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
          <Box sx={{ mb: 0 }}>
            <SectionHeader
              eyebrow="Selected Work"
              title="Projects & Applications"
              subtitle="Full-stack web apps, point-of-sale tools, and database-driven management systems."
            />
          </Box>

          {compact && (
            <Button
              component={Link}
              href="/project"
              variant="text"
              endIcon={<ArrowForwardIcon />}
              sx={{ alignSelf: { xs: "flex-start", md: "center" }, mb: { xs: 1, md: 4 } }}
            >
              Open Projects Page
            </Button>
          )}
        </Stack>

        {/* Category Filter */}
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 4 }}>
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <Chip
                key={cat}
                label={cat}
                clickable
                onClick={() => setSelectedCategory(cat)}
                color={active ? "primary" : "default"}
                variant={active ? "filled" : "outlined"}
                sx={{
                  px: 1,
                  fontWeight: active ? 700 : 500,
                  borderColor: active ? "primary.main" : theme.palette.divider,
                  bgcolor: active ? "primary.main" : alpha(theme.palette.background.paper, 0.5),
                }}
              />
            );
          })}
        </Stack>

        {/* Grid */}
        <Grid container spacing={3}>
          {visibleProjects.map((project) => (
            <Grid item xs={12} sm={6} lg={4} key={project.id}>
              <ProjectCard project={project} onSelect={setActiveProject} />
            </Grid>
          ))}
        </Grid>
      </Container>

      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </Box>
  );
}
