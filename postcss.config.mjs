// Tailwind v4 в Next.js подключается через PostCSS-плагин.
// Turbopack (бандлер по умолчанию в Next 16) обрабатывает этот конфиг сам.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
