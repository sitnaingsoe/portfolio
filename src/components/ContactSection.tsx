import React, { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import SendIcon from "@mui/icons-material/Send";
import SectionHeader from "@/components/SectionHeader";
import { profile } from "@/data/portfolio";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactSection() {
  const theme = useTheme();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    message: string;
    mailtoUrl?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoUrl = (data: FormState) => {
    const subject = encodeURIComponent(data.subject.trim() || `Portfolio Inquiry from ${data.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${data.name.trim()}\nEmail: ${data.email.trim()}\n\n${data.message.trim()}`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);
    if (!validate()) return;

    setSubmitting(true);
    const mailtoUrl = buildMailtoUrl(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !result.ok) {
        setSubmitStatus({
          type: "error",
          message: result.message || "Could not submit your inquiry. You can email me directly below.",
          mailtoUrl,
        });
      } else {
        setSubmitStatus({
          type: "success",
          message:
            result.message ||
            "Your message was validated and recorded. For immediate delivery, you can also send it via your email app.",
          mailtoUrl,
        });
        setForm(initialForm);
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Network error while sending. Please use the direct email button below.",
        mailtoUrl,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange =
    (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  return (
    <Box id="contact" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionHeader
          eyebrow="Get in Touch"
          title="Let’s Build Something Together"
          subtitle="Have a project, collaboration idea, or full-stack role in mind? Reach out directly or send a message below."
        />

        <Grid container spacing={4}>
          {/* Left: Direct Contact Cards */}
          <Grid item xs={12} md={5}>
            <Stack spacing={2.5}>
              <Card>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 42,
                          height: 42,
                          borderRadius: 2.5,
                          display: "grid",
                          placeItems: "center",
                          bgcolor: alpha(theme.palette.primary.main, 0.12),
                          color: "primary.main",
                        }}
                      >
                        <EmailOutlinedIcon fontSize="small" />
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Email
                        </Typography>
                        <Typography
                          component="a"
                          href={`mailto:${profile.email}`}
                          variant="body1"
                          fontWeight={600}
                          sx={{
                            color: "text.primary",
                            textDecoration: "none",
                            "&:hover": { color: "primary.main" },
                          }}
                        >
                          {profile.email}
                        </Typography>
                      </Box>
                    </Stack>

                    <Tooltip title="Copy email">
                      <IconButton onClick={handleCopyEmail} aria-label="Copy email address" size="small">
                        <ContentCopyIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </CardContent>
              </Card>

              <Card>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 42,
                          height: 42,
                          borderRadius: 2.5,
                          display: "grid",
                          placeItems: "center",
                          bgcolor: alpha(theme.palette.primary.main, 0.12),
                          color: "primary.main",
                        }}
                      >
                        <GitHubIcon fontSize="small" />
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                          GitHub
                        </Typography>
                        <Typography
                          component="a"
                          href={profile.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="body1"
                          fontWeight={600}
                          sx={{
                            color: "text.primary",
                            textDecoration: "none",
                            "&:hover": { color: "primary.main" },
                          }}
                        >
                          {profile.githubHandle}
                        </Typography>
                      </Box>
                    </Stack>

                    <IconButton
                      component="a"
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open GitHub profile"
                      size="small"
                    >
                      <LaunchIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                </CardContent>
              </Card>

              <Card
                sx={{
                  bgcolor: alpha(theme.palette.primary.main, 0.06),
                  borderColor: alpha(theme.palette.primary.main, 0.25),
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                    Availability
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {profile.availability}. Looking for frontend, full-stack, and web engineering opportunities
                    involving React, Next.js, TypeScript, and SQL backends.
                  </Typography>
                </CardContent>
              </Card>
            </Stack>
          </Grid>

          {/* Right: Contact Form */}
          <Grid item xs={12} md={7}>
            <Card>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Box component="form" onSubmit={handleSubmit} noValidate>
                  <Stack spacing={2.5}>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Your Name"
                          name="name"
                          fullWidth
                          required
                          value={form.name}
                          onChange={handleChange("name")}
                          error={Boolean(errors.name)}
                          helperText={errors.name}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Your Email"
                          name="email"
                          type="email"
                          fullWidth
                          required
                          value={form.email}
                          onChange={handleChange("email")}
                          error={Boolean(errors.email)}
                          helperText={errors.email}
                        />
                      </Grid>
                    </Grid>

                    <TextField
                      label="Subject (Optional)"
                      name="subject"
                      fullWidth
                      value={form.subject}
                      onChange={handleChange("subject")}
                    />

                    <TextField
                      label="Message"
                      name="message"
                      multiline
                      rows={5}
                      fullWidth
                      required
                      value={form.message}
                      onChange={handleChange("message")}
                      error={Boolean(errors.message)}
                      helperText={errors.message}
                    />

                    {submitStatus && (
                      <Alert
                        severity={submitStatus.type}
                        action={
                          submitStatus.mailtoUrl ? (
                            <Button
                              color="inherit"
                              size="small"
                              component="a"
                              href={submitStatus.mailtoUrl}
                              endIcon={<LaunchIcon fontSize="small" />}
                            >
                              Email App
                            </Button>
                          ) : undefined
                        }
                      >
                        {submitStatus.message}
                      </Alert>
                    )}

                    <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ sm: "center" }}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={submitting}
                        startIcon={
                          submitting ? <CircularProgress size={16} color="inherit" /> : <SendIcon fontSize="small" />
                        }
                      >
                        {submitting ? "Sending..." : "Send Message"}
                      </Button>

                      <Typography variant="caption" color="text.secondary">
                        Prefer your email client?{" "}
                        <Box
                          component="a"
                          href={`mailto:${profile.email}`}
                          sx={{ color: "primary.main", textDecoration: "underline" }}
                        >
                          Write directly
                        </Box>
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={copied}
        autoHideDuration={2500}
        onClose={() => setCopied(false)}
        message={`Copied ${profile.email} to clipboard`}
      />
    </Box>
  );
}
