import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    tailwindcss({
      theme: {
        extend: {
          fontFamily: {
            roboto: ['"Roboto"', "sans-serif"],
          },
        },
      },
      daisyui: {
        themes: ["light"], // force light theme
        darkTheme: false, // disable automatic dark mode
      },
    }),
  ],
});
