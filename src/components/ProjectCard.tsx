import React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const theme = useTheme();

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          borderColor: alpha(theme.palette.primary.main, 0.5),
          boxShadow:
            theme.palette.mode === "dark"
              ? `0 12px 32px rgba(0, 0, 0, 0.4)`
              : `0 12px 28px rgba(15, 23, 42, 0.09)`,
        },
      }}
    >
      <CardContent sx={{ p: 3, flexGrow: 1, display: "flex", flexDirection: "column" }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.75 }}>
          <Chip
            label={project.category}
            size="small"
            sx={{
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              color: "primary.main",
              fontWeight: 600,
              fontSize: "0.75rem",
            }}
          />
          {project.featured && (
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Featured
            </Typography>
          )}
        </Stack>

        <Typography variant="h6" fontWeight={700} gutterBottom>
          {project.title}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7, mb: 2.5 }}>
          {project.description}
        </Typography>

        <Box sx={{ mt: "auto" }}>
          <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
            {project.techStack.map((tech) => (
              <Chip
                key={tech}
                label={tech}
                size="small"
                variant="outlined"
                sx={{
                  fontSize: "0.74rem",
                  borderColor: theme.palette.divider,
                }}
              />
            ))}
          </Stack>
        </Box>
      </CardContent>

      <CardActions
        sx={{
          px: 3,
          pb: 2.5,
          pt: 0,
          justifyContent: "space-between",
          borderTop: `1px solid ${theme.palette.divider}`,
          mt: 0.5,
        }}
      >
        <Stack direction="row" spacing={1} sx={{ pt: 1.5, width: "100%", justifyContent: "space-between" }}>
          <Button
            size="small"
            variant="text"
            startIcon={<InfoOutlinedIcon fontSize="small" />}
            onClick={() => onSelect(project)}
            sx={{ color: "text.primary", px: 1 }}
          >
            Details
          </Button>

          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              variant="outlined"
              component="a"
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<GitHubIcon fontSize="small" />}
              sx={{
                borderColor: theme.palette.divider,
                color: "text.primary",
                px: 1.5,
                py: 0.5,
              }}
            >
              GitHub
            </Button>

            {project.demo && project.demo !== "#" && (
              <Button
                size="small"
                variant="contained"
                component="a"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                endIcon={<LaunchIcon fontSize="small" />}
                sx={{ px: 1.5, py: 0.5 }}
              >
                Live
              </Button>
            )}
          </Stack>
        </Stack>
      </CardActions>
    </Card>
  );
}
