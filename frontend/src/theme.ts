import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const customConfig = defineConfig({
  globalCss: {
    html: {
      fontSize: "20px",
      "@media (max-width: 767px)": {
        fontSize: "16px",
      },
    },
  },
  theme: {
    tokens: {
      colors: {
        lake: {
          50: { value: "#e6f2f0" },
          100: { value: "#b7dfd8" },
          200: { value: "#93cac1" },
          300: { value: "#71b5aa" },
          400: { value: "#509f94" },
          500: { value: "#2f8a7e" },
          600: { value: "#027468" },
          700: { value: "#015a51" },
          800: { value: "#00423b" },
          900: { value: "#002b26" },
          950: { value: "#001512" },
        },
      },
    },
    semanticTokens: {
      colors: {
        accent: {
          solid: {
            value: { _light: "{colors.lake.600}", _dark: "{colors.lake.400}" },
          },
          contrast: {
            value: { _light: "{colors.white}", _dark: "{colors.white}" },
          },
          fg: {
            value: { _light: "{colors.lake.700}", _dark: "{colors.lake.300}" },
          },
          muted: {
            value: { _light: "{colors.lake.100}", _dark: "{colors.lake.900}" },
          },
          subtle: {
            value: { _light: "{colors.lake.50}", _dark: "{colors.lake.950}" },
          },
          emphasized: {
            value: { _light: "{colors.lake.200}", _dark: "{colors.lake.800}" },
          },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, customConfig);
