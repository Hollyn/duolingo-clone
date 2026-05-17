import type { ViewStyle } from "react-native";

import { colors } from "./colors";

export const radii = {
  panel: 28,
  swatch: 14,
} as const;

export const shadows = {
  panel: {
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.045,
    shadowRadius: 20,
    elevation: 2,
  } satisfies ViewStyle,
} as const;

export const layout = {
  maxWidth: 1480,
} as const;
