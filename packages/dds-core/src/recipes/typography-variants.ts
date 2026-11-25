export const typographyVariants = {
  color: {
    main: { color: "fg.main" },
    muted: { color: "fg.muted" },
  },
  align: {
    start: { textAlign: "start" },
    center: { textAlign: "center" },
    end: { textAlign: "end" },
  },
  lineClamp: {
    1: { lineClamp: 1 },
    2: { lineClamp: 2 },
    3: { lineClamp: 3 },
    4: { lineClamp: 4 },
  },
} as const;
