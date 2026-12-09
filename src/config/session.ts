// Signed-in user shown in the platform header.
// Placeholder until authentication is wired up — replace with the session
// from the auth provider (e.g. in the (platform) layout).
export const currentUser = {
  initial: "A",
  /** Workspace context selector label. */
  context: "Self",
} as const;
