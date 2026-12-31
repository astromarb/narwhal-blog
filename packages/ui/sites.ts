const local = process.env.NODE_ENV === "development";

export const sites = {
  main: process.env.NEXT_PUBLIC_MAIN_URL ||
    (local ? "http://localhost:3000" : "https://marvinlopezacevedo.com"),
  blog: process.env.NEXT_PUBLIC_BLOG_URL ||
    (local ? "http://localhost:3001" : "https://blog.marvinlopezacevedo.com"),
  lab: process.env.NEXT_PUBLIC_LAB_URL ||
    (local ? "http://localhost:3002" : "https://projects.marvinlopezacevedo.com"),
};

export const themes = ["folio", "dune", "graphite", "peat", "carbon", "canopy"] as const;

export const fieldModeBoot = `(() => {
  const themes = ${JSON.stringify(themes)};
  let theme = themes[0];
  try {
    const value = document.cookie.match(/(?:^|; )marvinTheme=([^;]+)/)?.[1] || localStorage.getItem("marvinTheme");
    if (themes.includes(value)) theme = value;
  } catch {}
  document.documentElement.dataset.palette = theme;
  let mode = "day";
  try {
    const saved = document.cookie.match(/(?:^|; )marvinFieldMode=(night|day)(?:;|$)/);
    if ((saved?.[1] || localStorage.getItem("marvinFieldMode")) === "night") mode = "night";
  } catch {}
  document.documentElement.dataset.fieldMode = mode;
})();`;
