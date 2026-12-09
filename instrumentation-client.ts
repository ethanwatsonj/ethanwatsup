import posthog from "posthog-js";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

if (token && process.env.NODE_ENV === "production") {
  posthog.init(token, {
    api_host: host,
    defaults: "2026-08-30",
    disable_session_recording: false,
    session_recording: {
      maskAllInputs: true,
    },
  });
}
