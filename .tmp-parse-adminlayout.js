const fs = require("fs");
const parser = require("@babel/parser");
const p = "src/components/layouts/AdminLayout.vue";
const s = fs.readFileSync(p, "utf8");
const m = s.match(/<script setup lang="ts">([\s\S]*?)<\/script>/);
const code = m ? m[1] : "";
try {
  parser.parse(code, { sourceType: "module", plugins: ["typescript"] });
  console.log("BABEL_PARSE_OK");
} catch (e) {
  console.log("BABEL_PARSE_ERR", e.message);
  console.log("LOC", JSON.stringify(e.loc));
}
