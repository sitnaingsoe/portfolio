import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { useThemeMode } from "@/context/ThemeModeContext";
import { profile } from "@/data/portfolio";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Skills", path: "/skill" },
  { label: "Projects", path: "/project" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const theme = useTheme();
  const { mode, toggleMode } = useThemeMode();

  const handleToggle = () => setMobileOpen((prev) => !prev);

  const isActive = (path: string) =>
    path === "/" ? router.pathname === "/" : router.pathname.startsWith(path);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backdropFilter: "blur(14px)",
          backgroundColor: alpha(theme.palette.background.default, 0.8),
          borderBottom: `1px solid ${theme.palette.divider}`,
          color: "text.primary",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 72 }, justifyContent: "space-between" }}>
            {/* Brand */}
            <Stack
              component={Link}
              href="/"
              direction="row"
              alignItems="center"
              spacing={1.25}
              sx={{ textDecoration: "none", color: "inherit" }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: "10px",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 800,
                  fontSize: "0.85rem",
                  letterSpacing: "-0.03em",
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  color: "#fff",
                }}
              >
                SN
              </Box>
              <Typography variant="subtitle1" fontWeight={700} letterSpacing="-0.02em">
                {profile.name}
              </Typography>
            </Stack>

            {/* Desktop Navigation */}
            <Stack
              direction="row"
              spacing={0.5}
              alignItems="center"
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              {navItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <Button
                    key={item.path}
                    component={Link}
                    href={item.path}
                    size="small"
                    sx={{
                      px: 1.75,
                      py: 0.9,
                      borderRadius: 2,
                      color: active ? "primary.main" : "text.secondary",
                      backgroundColor: active ? alpha(theme.palette.primary.main, 0.1) : "transparent",
                      fontWeight: active ? 700 : 500,
                      "&:hover": {
                        color: "text.primary",
                        backgroundColor: alpha(theme.palette.text.primary, 0.06),
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Stack>

            {/* Actions */}
            <Stack direction="row" spacing={1} alignItems="center">
              <Tooltip title={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
                <IconButton
                  onClick={toggleMode}
                  aria-label="Toggle color theme"
                  size="small"
                  sx={{
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: 2,
                    p: 1,
                  }}
                >
                  {mode === "dark" ? (
                    <LightModeOutlinedIcon fontSize="small" />
                  ) : (
                    <DarkModeOutlinedIcon fontSize="small" />
                  )}
                </IconButton>
              </Tooltip>

              <Button
                component={Link}
                href="/contact"
                variant="contained"
                size="small"
                endIcon={<ArrowOutwardIcon sx={{ fontSize: "16px !important" }} />}
                sx={{ display: { xs: "none", sm: "inline-flex" } }}
              >
                Hire Me
              </Button>

              <IconButton
                onClick={handleToggle}
                aria-label="Open navigation menu"
                sx={{
                  display: { xs: "inline-flex", md: "none" },
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: 2,
                }}
              >
                <MenuIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: 280,
            p: 2,
          },
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
          <Typography variant="subtitle1" fontWeight={700}>
            Navigation
          </Typography>
          <IconButton onClick={handleToggle} aria-label="Close navigation menu" size="small">
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>

        <Divider sx={{ mb: 1.5 }} />

        <List disablePadding>
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component={Link}
                  href={item.path}
                  onClick={() => setMobileOpen(false)}
                  selected={active}
                  sx={{
                    borderRadius: 2,
                    "&.Mui-selected": {
                      backgroundColor: alpha(theme.palette.primary.main, 0.12),
                      color: "primary.main",
                    },
                  }}
                >
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{ fontWeight: active ? 700 : 500 }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Box sx={{ mt: "auto", pt: 2 }}>
          <Button
            component={Link}
            href="/contact"
            variant="contained"
            fullWidth
            onClick={() => setMobileOpen(false)}
            endIcon={<ArrowOutwardIcon fontSize="small" />}
          >
            Get in Touch
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
