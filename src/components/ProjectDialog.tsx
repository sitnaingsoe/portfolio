import React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import { ProjectItem } from "@/data/portfolio";

interface ProjectDialogProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const theme = useTheme();

  if (!project) return null;

  return (
    <Dialog
      open={Boolean(project)}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          border: `1px solid ${theme.palette.divider}`,
        },
      }}
    >
      <DialogTitle sx={{ pr: 6, pb: 1.5 }}>
        <Chip
          label={project.category}
          size="small"
          sx={{
            mb: 1,
            bgcolor: alpha(theme.palette.primary.main, 0.12),
            color: "primary.main",
            fontWeight: 600,
          }}
        />
        <Typography variant="h5" fontWeight={700}>
          {project.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {project.tagline}
        </Typography>

        <IconButton
          onClick={onClose}
          aria-label="Close project details"
          sx={{ position: "absolute", right: 12, top: 12 }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <Divider />

      <DialogContent sx={{ py: 3 }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
              Overview
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75 }}>
              {project.description}
            </Typography>
          </Box>

          <Box>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
              Key Capabilities
            </Typography>
            <List dense disablePadding>
              {project.highlights.map((item) => (
                <ListItem key={item} disableGutters sx={{ alignItems: "flex-start", py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 28, mt: 0.35, color: "primary.main" }}>
                    <CheckCircleOutlineIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary={item}
                    primaryTypographyProps={{ variant: "body2", color: "text.secondary", lineHeight: 1.6 }}
                  />
                </ListItem>
              ))}
            </List>
          </Box>

          <Box>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
              Technology Stack
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {project.techStack.map((tech) => (
                <Chip key={tech} label={tech} size="small" variant="outlined" />
              ))}
            </Stack>
          </Box>
        </Stack>
      </DialogContent>

      <Divider />

      <DialogActions sx={{ px: 3, py: 2, justifyContent: "space-between" }}>
        <Button onClick={onClose} color="inherit">
          Close
        </Button>

        <Stack direction="row" spacing={1}>
          <Button
            component="a"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            startIcon={<GitHubIcon fontSize="small" />}
          >
            View Source
          </Button>
          {project.demo && project.demo !== "#" && (
            <Button
              component="a"
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              endIcon={<LaunchIcon fontSize="small" />}
            >
              Live Demo
            </Button>
          )}
        </Stack>
      </DialogActions>
    </Dialog>
  );
}
