import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#0F172A", // Deep Blue
                    light: "#1E293B",
                    foreground: "#F8FAFC",
                },
                accent: {
                    DEFAULT: "#10B981", // Emerald Green
                    hover: "#059669",
                    foreground: "#FFFFFF",
                },
                background: "#F8FAFC",
                surface: "#FFFFFF",
                muted: "#94A3B8",
                text: {
                    DEFAULT: "#374151",
                    dark: "#111827",
                },
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};
export default config;
