export type ColorToken = {
  name: string;
  hex: string;
};

export const colors = {
  brandPurple: "#6C4EF5",
  brandDeepPurple: "#5B3BF6",
  brandBlue: "#4D8BFF",
  brandGreen: "#21C16B",
  success: "#21C16B",
  warning: "#FFC800",
  streak: "#FF8A00",
  error: "#FF4D4F",
  info: "#4D8BFF",
  textPrimary: "#0D132B",
  textSecondary: "#6B7280",
  border: "#E5E7EB",
  surface: "#F6F7FB",
  background: "#FFFFFF",
  page: "#FBFBFE",
} as const;

export const primaryColorTokens: ColorToken[] = [
  { name: "LINGUA PURPLE", hex: colors.brandPurple },
  { name: "LINGUA DEEP PURPLE", hex: colors.brandDeepPurple },
  { name: "LINGUA BLUE", hex: colors.brandBlue },
  { name: "LINGUA GREEN", hex: colors.brandGreen },
];

export const semanticColorTokens: ColorToken[] = [
  { name: "SUCCESS", hex: colors.success },
  { name: "WARNING", hex: colors.warning },
  { name: "STREAK", hex: colors.streak },
  { name: "ERROR", hex: colors.error },
  { name: "INFO", hex: colors.info },
];

export const neutralColorTokens: ColorToken[] = [
  { name: "TEXT / PRIMARY", hex: colors.textPrimary },
  { name: "TEXT / SECONDARY", hex: colors.textSecondary },
  { name: "BORDER", hex: colors.border },
  { name: "SURFACE", hex: colors.surface },
  { name: "BACKGROUND", hex: colors.background },
];
