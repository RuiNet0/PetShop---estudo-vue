/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        // Semantic palette for Petshop: preto, azul, branco, e detalhes dourados
        primary: {
          DEFAULT: '#0ea5e9', // azul principal
          600: '#0284c7',
          700: '#0369a1'
        },
        secondary: {
          DEFAULT: '#0f1724', // quase preto para elementos primários
          500: '#111827',
          400: '#374151'
        },
        background: {
          DEFAULT: '#f8fafc', // fundo claro
          subtle: '#f1f5f9'
        },
        surface: {
          DEFAULT: '#ffffff', // cards e superfícies
          muted: '#ffffffcc'
        },
        text: {
          DEFAULT: '#0b1220',
          muted: '#6b7280',
          inverse: '#ffffff'
        },
        border: '#e6edf3',
        gold: {
          DEFAULT: '#D4AF37', // dourado para detalhes
          dark: '#B8860B'
        },
        success: '#16a34a',
        info: '#0ea5e9',
        warning: '#f59e0b',
        danger: '#ef4444',
        // Convenience named colors mapping to the brand look
        brand: {
          DEFAULT: '#0ea5e9'
        },
      },
      fontFamily: {
        // Sans primary for UI, display for headings
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'Cambria', "Times New Roman", 'Times', 'serif'],
      },
      spacing: {
        // Useful extended spacing scale
        '72': '18rem',
        '80': '20rem',
        '84': '21rem',
        '96': '24rem'
      },
      boxShadow: {
        // Subtle and elevated shadows tuned for the petshop aesthetic
        sm: '0 1px 2px rgba(2,6,23,0.04)',
        DEFAULT: '0 6px 18px rgba(2,6,23,0.06)',
        md: '0 8px 24px rgba(2,6,23,0.08)',
        lg: '0 12px 40px rgba(2,6,23,0.10)',
        xl: '0 20px 60px rgba(2,6,23,0.12)',
        'gold-glow': '0 6px 18px rgba(212,175,55,0.18)'
      },
    },
  },
  plugins: [],
}
