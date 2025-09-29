/** @type {import('tailwindcss').Config} */
module.exports = {
    prefix: "tw-",
    corePlugins: { preflight: false },
    content: ["index.html", "react/**/*.{ts,tsx,js,jsx}"],
    theme: {
        extend: {},
    },
    plugins: [],
};
