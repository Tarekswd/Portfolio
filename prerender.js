// Runs after `vite build`: puts the rendered app and its CSS into dist/index.html,
// so crawlers that don't run JavaScript get the content and no stylesheet blocks rendering.
import assert from "node:assert/strict";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App from "./dist-ssr/App.js";

const page = "dist/index.html";
let html = readFileSync(page, "utf8");

const stylesheet = html.match(/<link rel="stylesheet"[^>]*href="[^"]*(\/assets\/[^"]+\.css)"[^>]*>/);
assert(stylesheet, "no stylesheet link in dist/index.html");
const css = readFileSync(`dist${stylesheet[1]}`, "utf8");
html = html.replace(stylesheet[0], () => `<style>${css}</style>`);

const root = '<div id="root"></div>';
assert(html.includes(root), "no empty #root in dist/index.html");
const app = renderToString(createElement(App));
assert(app.includes("<h1") && app.includes('id="contact"'), "rendered app is missing content");
html = html.replace(root, () => `<div id="root">${app}</div>`);

writeFileSync(page, html);
rmSync("dist-ssr", { recursive: true });
