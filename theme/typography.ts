export type TypographyToken = {
  key:
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "bodyLarge"
    | "bodyMedium"
    | "bodySmall"
    | "caption";
  label: string;
  usage: string;
  size: string;
  weight: string;
  lineHeight: string;
};

export const typographyTokens: TypographyToken[] = [
  {
    key: "h1",
    label: "H1",
    usage: "Page / Screen Title",
    size: "32px",
    weight: "Bold",
    lineHeight: "1.2",
  },
  {
    key: "h2",
    label: "H2",
    usage: "Section Title",
    size: "24px",
    weight: "SemiBold",
    lineHeight: "1.3",
  },
  {
    key: "h3",
    label: "H3",
    usage: "Card / Module Title",
    size: "20px",
    weight: "SemiBold",
    lineHeight: "1.3",
  },
  {
    key: "h4",
    label: "H4",
    usage: "Subheading",
    size: "16px",
    weight: "Medium",
    lineHeight: "1.4",
  },
  {
    key: "bodyLarge",
    label: "Body Large",
    usage: "Important content",
    size: "16px",
    weight: "Regular",
    lineHeight: "1.6",
  },
  {
    key: "bodyMedium",
    label: "Body Medium",
    usage: "Body text",
    size: "14px",
    weight: "Regular",
    lineHeight: "1.6",
  },
  {
    key: "bodySmall",
    label: "Body Small",
    usage: "Supporting text",
    size: "13px",
    weight: "Regular",
    lineHeight: "1.6",
  },
  {
    key: "caption",
    label: "Caption",
    usage: "Labels, meta text",
    size: "11px",
    weight: "Regular",
    lineHeight: "1.4",
  },
];
