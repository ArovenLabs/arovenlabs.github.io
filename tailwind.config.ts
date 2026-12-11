import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Enterprise Dark Theme Tokens mapped to CSS variables
        "background": "var(--background)",
        "surface": "var(--surface)",
        "surface-container-lowest": "var(--surface-container-lowest)",
        "surface-container-low": "var(--surface-container-low)",
        "surface-container-high": "var(--surface-container-high)",
        "on-surface": "var(--on-surface)",
        "on-surface-variant": "var(--on-surface-variant)",
        
        "primary": "var(--primary)",
        "on-primary": "var(--on-primary)",
        "primary-container": "var(--primary-container)",
        "on-primary-container": "var(--on-primary-container)",
        
        "secondary": "var(--secondary)",
        "outline": "var(--outline)",
        "outline-variant": "var(--outline-variant)",
        
        "error": "var(--error)",
        "error-container": "var(--error-container)",
        "on-error-container": "var(--on-error-container)",
        
        // Shadcn fallbacks
        foreground: "var(--on-surface)",
        card: {
          DEFAULT: "var(--surface-container-low)",
          foreground: "var(--on-surface)",
        },
        popover: {
          DEFAULT: "var(--surface-container-low)",
          foreground: "var(--on-surface)",
        },
        muted: {
          DEFAULT: "var(--surface-container-high)",
          foreground: "var(--secondary)",
        },
        accent: {
          DEFAULT: "var(--surface-container-high)",
          foreground: "var(--on-surface)",
        },
        destructive: {
          DEFAULT: "var(--error)",
          foreground: "var(--on-error)",
        },
        border: "var(--outline-variant)",
        input: "var(--outline-variant)",
        ring: "var(--primary)",
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem",
        md: "calc(0.25rem - 2px)",
        sm: "calc(0.25rem - 4px)",
      },
      spacing: {
        "gutter": "24px",
        "stack-xs": "4px",
        "margin-desktop": "40px",
        "container-max": "1280px",
        "unit": "8px",
        "margin-mobile": "16px",
        "stack-lg": "48px",
        "stack-md": "24px",
        "stack-sm": "12px"
      },
      fontFamily: {
        "display-lg": ["var(--font-playfair)", "Georgia", "serif"],
        "headline-lg-mobile": ["var(--font-playfair)", "Georgia", "serif"],
        "body-md": ["var(--font-dm-sans)", "Arial", "sans-serif"],
        "headline-lg": ["var(--font-playfair)", "Georgia", "serif"],
        "label-sm": ["var(--font-dm-mono)", "monospace"],
        "body-lg": ["var(--font-dm-sans)", "Arial", "sans-serif"],
        "title-md": ["var(--font-dm-sans)", "Arial", "sans-serif"],
        "code-md": ["var(--font-dm-mono)", "monospace"]
      },
      fontSize: {
        "display-lg": ["48px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "headline-lg-mobile": ["24px", { "lineHeight": "1.2", "fontWeight": "600" }],
        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "headline-lg": ["32px", { "lineHeight": "1.2", "fontWeight": "600" }],
        "label-sm": ["12px", { "lineHeight": "1.2", "fontWeight": "600", "letterSpacing": "0.05em", "textTransform": "uppercase" }],
        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "title-md": ["20px", { "lineHeight": "1.4", "fontWeight": "600" }],
        "code-md": ["14px", { "lineHeight": "1.5", "letterSpacing": "-0.01em", "fontWeight": "500" }]
      }
    },
  },
  plugins: [],
};
export default config;
