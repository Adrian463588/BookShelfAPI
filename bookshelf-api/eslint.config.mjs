import js from "@eslint/js";
import globals from "globals";

/** @type {import('eslint').Linter.Config[]} */
export default [
  // 1. Masukkan konfigurasi rekomendasi (pengganti 'extends')
  js.configs.recommended,

  // 2. Konfigurasi utama untuk semua file JS
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      globals: {
        ...globals.node, // Mengaktifkan variabel global Node.js (process, module, dll)
      },
      sourceType: "commonjs", // Default untuk proyek ini
      ecmaVersion: "latest",
    },
    rules: {
      // HAPUS aturan styling (indent, quotes, semi, linebreak-style)
      // agar Prettier yang menangani formatting sepenuhnya.

      "no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
        },
      ],
      // UBAH ke 'off' agar console.log/error diperbolehkan di backend
      "no-console": "off",
    },
  },

  // 3. Override khusus untuk file .mjs (jika ada)
  {
    files: ["**/*.mjs"],
    languageOptions: {
      sourceType: "module",
    },
  },
];
