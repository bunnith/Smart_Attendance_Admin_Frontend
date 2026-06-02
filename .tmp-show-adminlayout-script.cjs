const fs = require("fs");
const p = "src/components/layouts/AdminLayout.vue";
const s = fs.readFileSync(p, "utf8");
const m = s.match(/<script setup lang="ts">([\s\S]*?)<\/script>/);
const code = m ? m[1] : "";
const lines = code.split(/\r?\n/);
for (let i = 55; i <= 75; i++) {
  const txt = lines[i - 1] ?? "";
  console.log(String(i).padStart(3, " ") + "|" + txt);
}
