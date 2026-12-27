const fs = require("node:fs");
for (const item of "index.html sw.js manifest.webmanifest assets explore diagnose children goods wrongbook finals english data/topics.json data/dependencies.json data/cn-curriculum-standards.json data/id-aliases.json data/questions data/english data/mappings data/questions.json LICENSE".split(" ")) {
  fs.cpSync(item, "dist/" + item, {recursive:true});
}
for (const script of ["account","sync","stats-config","stats"]) {
  fs.writeFileSync("dist/assets/" + script + ".js", "/* Local only */");
}
const home = "dist/index.html";
const credit = '<p style="text-align:center"><a href="https://github.com/xiaoyang111222/cn-math-taxonomy">xiaoyang111222 / cn-math-taxonomy</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a> · 本地存储版，已关闭云同步和访问统计</p>';
fs.writeFileSync(home, fs.readFileSync(home,"utf8").replace("</body>",credit+"\n</body>"));
