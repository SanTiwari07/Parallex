require("esbuild").buildSync({
  entryPoints: ["src/player.tsx"],
  bundle: true,
  outfile: "work/player.js",
  define: { "process.env.NODE_ENV": '"production"' },
  minify: true,
});
require("fs").writeFileSync(
  "work/player.html",
  '<!doctype html><meta charset=utf-8><style>body{margin:0;overflow:hidden}</style><div id="mount"></div><script src="player.js"></script>',
);
