/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Lato', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            },
            colors: {
                border: "hsl(var(--color-border))",
                input: "hsl(var(--color-input))",
                ring: "hsl(var(--color-ring))",
                background: "hsl(var(--color-background))",
                foreground: "hsl(var(--color-foreground))",
                primary: {
                    DEFAULT: "hsl(var(--color-primary))",
                    foreground: "hsl(var(--color-primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--color-secondary))",
                    foreground: "hsl(var(--color-secondary-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--color-destructive))",
                    foreground: "hsl(var(--color-destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--color-muted))",
                    foreground: "hsl(var(--color-muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--color-accent))",
                    foreground: "hsl(var(--color-accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--color-popover))",
                    foreground: "hsl(var(--color-popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--color-card))",
                    foreground: "hsl(var(--color-card-foreground))",
                },
            },
            borderRadius: {
                none: "0px",
                sm: "0.125rem",
                DEFAULT: "0.25rem",
                md: "0.375rem",
                lg: "0.5rem",
                xl: "0.75rem",
                "2xl": "1rem",
                "3xl": "1.5rem",
                full: "9999px",
            },
        },
    },
    plugins: [],
}
