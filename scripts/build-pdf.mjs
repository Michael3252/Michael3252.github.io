// 사이트 데이터(src/data/portfolio.ts)로 배포용 포트폴리오 PDF를 만든다.
// 사용법: node scripts/build-pdf.mjs [--preview <폴더>]
// Microsoft Edge나 Google Chrome, Noto Sans KR 정적 글꼴(Regular, Medium, Bold TTF)이 필요하다.
// 다른 브라우저는 PDF_BROWSER, 글꼴 폴더는 PDF_FONT_DIR로 지정한다.
// --preview를 주면 쪽마다 PNG를 함께 저장한다.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { activities, awards, contact, credentials, education, featured, fields, projects } from "../src/data/portfolio.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const site = "https://michael3252.github.io";
const output = join(root, "public", "pdf", "kim-hyeonseok-portfolio.pdf");
const previewAt = process.argv.indexOf("--preview");
const previewDir = previewAt > 0 && process.argv[previewAt + 1] ? resolve(process.argv[previewAt + 1]) : null;
const font = "Noto Sans KR";
// 시스템의 가변 글꼴이 잡히면 PDF에 Type3 윤곽으로 들어가 파일이 커진다. 정적 글꼴 파일을 지정해 TrueType 부분 글꼴로 넣는다.
const fontDirs = [process.env.PDF_FONT_DIR, "C:/Windows/Fonts", join(homedir(), "AppData/Local/Microsoft/Windows/Fonts"), "/Library/Fonts", join(homedir(), "Library/Fonts"), "/usr/share/fonts/truetype/noto", "/usr/share/fonts/opentype/noto", join(homedir(), ".local/share/fonts")].filter(Boolean);
function fontUrl(file) {
  for (const dir of fontDirs) if (existsSync(join(dir, file))) return pathToFileURL(join(dir, file)).href;
  throw new Error(file + "을 찾지 못했습니다. Noto Sans KR 정적 글꼴을 설치하거나 PDF_FONT_DIR을 지정하세요.");
}
const fontFaces = [[400, "Regular"], [500, "Medium"], [700, "Bold"]].map(([weight, style]) => `@font-face { font-family: "PDF Sans"; font-weight: ${weight}; src: url("${fontUrl(`NotoSansKR-${style}.ttf`)}") format("truetype"); }`).join("\n");

// 상세 페이지에 없는 사진과 PDF에만 붙이는 링크. 나머지 내용은 모두 사이트 데이터에서 가져온다.
const pages = {
  dalgrak: {
    rows: [["dalgrak-chat", "dalgrak-run"]]
  },
  "interface-map": {
    rows: [[{ image: "interface-map", caption: "Interface Map으로 그린 옷 쇼핑몰 구조입니다. 웹 앱의 화면부터 API 서버, 서비스, 데이터베이스까지 객체 22개와 인터페이스 38개를 한 캔버스에 담았습니다." }]]
  },
  "maritime-search": {
    rows: [[
      { image: "maritime-demo", caption: "현행 DRIFT 데모의 12시간 후 수색 구역입니다. 저장소에서 제공하는 모의 데이터로 실행했습니다." },
      { image: "hackathon-award", caption: "SSAFY X Kakao Tech Bootcamp AI Hackathon 시상식" }
    ]]
  },
  jetank: {
    rows: [{ items: [{ image: "jetank-poster", caption: "실제 JETANK 시연 영상의 45초 무렵 장면입니다. 그리퍼가 블록을 들어 올렸습니다. 전체 영상은 1분 31초입니다." }] }],
    links: [["실물 시연 영상", "/media/jetank-demo.mp4"]]
  },
  "quality-platform": {
    meta: "삼성전자 네트워크사업부 연계",
    rows: [
      { side: "64%", items: ["quality-feature-comparison"] },
      [
        { image: "quality-agent-scope", caption: "요청에 조회 기간과 결함 상태가 없자 에이전트가 FormHost 폼을 띄워 범위를 묻는 단계입니다." },
        { image: "quality-agent-report", caption: "고른 범위로 조회해 만든 report.html을 옆 패널에 띄운 단계입니다. 두 화면은 TES.Web 데모의 디자인으로 재구성한 목업이며, 건수와 결함 ID 등은 가상 값입니다." }
      ]
    ]
  },
  "solar-vision": {
    rows: [{ items: [
      { image: "solar-aerial", caption: "원본 항공영상" },
      { image: "solar-mask", caption: "모델이 분리한 패널 영역" },
      { image: "solar-components", caption: "연결요소를 구분한 결과" }
    ] }],
    links: [["원본 방법론", "/media/solar-methods.webp"]]
  },
  umi: {
    rows: [["umi-simulation"]],
    float: { image: "umi-gripper", width: "30%" },
    links: [["공식 형상과 라이선스", "/models/so101-notice.txt"]]
  },
  "autonomous-taxi": {
    rows: [
      [{ image: "taxi-track", caption: "축소 도로 위의 자율주행 택시 차량입니다. 외부 카메라가 차량 위의 ArUco 마커를 읽어 위치를 추정합니다." }, "taxi-virtual-gps"],
      ["taxi-bev", "taxi-segmentation"]
    ]
  },
  "solar-forecast": { rows: [["solar-forecast-clouds", "solar-forecast-prediction"]] },
  "power-demand": { rows: [["power-demand-errors", "power-demand-holiday"]] }
};

const esc = value => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// 본문에서 K-최근접처럼 붙임표로 이은 낱말이 줄 끝에서 갈라지지 않게 한다.
const text = value => esc(value).replace(/[^\s/(),]+-[^\s/(),]+/g, word => `<span class="keep">${word}</span>`);
const pad = n => String(n).padStart(2, "0");
const absolute = href => /^(https?:|mailto:)/.test(href) ? href : site + href;
const mediaFile = image => join(root, "public", "media", image + ".webp");
// 이미지를 문서에 넣어 두면 브라우저 안에서 JPEG로 바꿀 수 있다(file:// 이미지는 캔버스에서 읽을 수 없다).
const dataUrl = image => "data:image/webp;base64," + readFileSync(mediaFile(image)).toString("base64");

function webpSize(image) {
  const b = readFileSync(mediaFile(image));
  const chunk = b.toString("ascii", 12, 16);
  if (chunk === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (chunk === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (chunk === "VP8L") { const v = b.readUInt32LE(21); return [1 + (v & 0x3fff), 1 + ((v >>> 14) & 0x3fff)]; }
  throw new Error("WebP 크기를 읽지 못했습니다: " + image);
}

// 문자열 항목은 해당 프로젝트 상세 페이지의 사진 설명을 그대로 쓴다.
function readingPhoto(project, image) {
  for (const [, , photos] of project.reading || []) for (const photo of photos || []) if (photo.image === image) return photo;
  throw new Error(project.slug + " 상세에 없는 사진: " + image);
}

function figure(project, item, cls = "", style = "") {
  const photo = typeof item === "string" ? readingPhoto(project, item) : item;
  const [w, h] = webpSize(photo.image);
  return `<figure${cls ? ` class="${cls}"` : ""} style="--ratio:${(w / h).toFixed(4)};${style}"><img src="${dataUrl(photo.image)}" width="${w}" height="${h}" alt="${esc(photo.alt || photo.caption)}"><figcaption>${text(photo.caption)}</figcaption></figure>`;
}

// 한 줄의 사진은 높이를 맞춘다. side는 사진 하나의 폭을 정하고 설명을 오른쪽에 둔다.
function figureRow(project, row) {
  const { side, items } = Array.isArray(row) ? { items: row } : row;
  return `<div class="row">${items.map(item => side ? figure(project, item, "side", `--image:${side}`) : figure(project, item)).join("")}</div>`;
}

const top = label => `<header class="top"><strong>김현석 개발자 포트폴리오</strong><span>${esc(label)}</span></header>`;
const foot = (left, n, total) => `<footer class="foot"><div class="links">${left}</div><span class="num">${pad(n)} / ${pad(total)}</span></footer>`;
const link = (label, href) => `<a href="${esc(absolute(href))}">${esc(label)}</a>`;

function coverPage(total) {
  const toc = projects.map((p, i) => `<a class="theme-${p.field}" href="#page-${pad(i + 2)}"><span class="field">${esc(fields[p.field])}</span><span>${esc(p.title)}</span><span class="no">${pad(i + 2)}</span></a>`);
  toc.push(`<a class="theme-cv" href="#page-${pad(total)}"><span class="field">이력</span><span>학력, 수상 및 자격</span><span class="no">${pad(total)}</span></a>`);
  return `<section class="page cover theme-service" id="page-01">${top("포트폴리오 소개")}<div class="content">
    <p class="eyebrow">소프트웨어 개발자</p><p class="name">김현석</p>
    <p class="intro">사용자의 문제를 찾아 웹서비스와 AI로 해결합니다. 서비스의 기획과 개발, 배포, 운영을 모두 경험했고, 로봇 제어 프로젝트도 수행했습니다.</p>
    <dl class="contact"><dt>이메일</dt><dd>${link(contact.email, "mailto:" + contact.email)}</dd><dt>GitHub</dt><dd>${link(contact.github.replace("https://", ""), contact.github)}</dd></dl>
    <nav class="toc"><h2>프로젝트와 이력</h2>${toc.join("")}</nav>
  </div>${foot(`<span>웹 포트폴리오</span>${link("michael3252.github.io", "/")}`, 1, total)}</section>`;
}

function projectPage(p, n, total) {
  const page = pages[p.slug] || {};
  const meta = [p.period, p.setting, p.award, page.meta].filter(Boolean);
  const links = [["프로젝트 상세", `/projects/${p.slug}/`], ...(p.links || []), ...(page.links || [])];
  const label = (featured.includes(p) ? "대표 프로젝트 / " : "프로젝트 / ") + fields[p.field];
  return `<section class="page theme-${p.field}" id="page-${pad(n)}">${top(label)}<div class="content">
    <h1>${esc(p.title)}</h1>
    ${meta.length ? `<p class="meta">${meta.map(m => `<span>${esc(m)}</span>`).join("")}</p>` : ""}
    <div class="role"><b>개인 기여</b><p>${text(p.role)}</p></div>
    ${page.rows ? `<div class="figs">${page.rows.map(row => figureRow(p, row)).join("")}</div>` : ""}
    <div class="reading">${page.float ? figure(p, page.float.image, "float", `width:${page.float.width}`) : ""}${(p.reading || []).map(([heading, body]) => `<section><h2>${esc(heading)}</h2><p>${text(body)}</p></section>`).join("")}</div>
    <p class="tags"><b>기술과 방법</b><span>${p.tags.map(esc).join(" / ")}</span></p>
  </div>${foot(links.map(([l, h]) => link(l, h)).join(""), n, total)}</section>`;
}

function resumePage(n, total) {
  const line = ([date, title, desc]) => `<div class="cv-line"><small>${esc(date)}</small><div><strong>${esc(title)}</strong>${desc ? `<p>${esc(desc)}</p>` : ""}</div></div>`;
  const section = (title, body, cls = "") => `<section class="cv-section"><h2>${title}</h2><div class="${cls}">${body}</div></section>`;
  return `<section class="page cv theme-service" id="page-${pad(n)}">${top("이력")}<div class="content">
    <header class="cv-head"><img src="${dataUrl("portrait")}" alt="김현석 프로필 사진"><div><h1>김현석</h1><p class="cv-role">소프트웨어 개발자</p><p class="cv-contact">${link(contact.email, "mailto:" + contact.email)}${link(contact.github.replace("https://", ""), contact.github)}</p></div></header>
    ${section("학력 및 교육", education.map(line).join(""))}
    ${section("수상", awards.map(line).join(""))}
    ${section("자격 및 어학", credentials.map(line).join(""), "cv-grid")}
    ${section("기타 활동", activities.map(line).join(""))}
  </div>${foot(link("michael3252.github.io", "/"), n, total)}</section>`;
}

const css = `
${fontFaces}
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: "PDF Sans"; font-weight: 400; color: #35475a; font-size: 8.7pt; line-height: 1.62; word-break: keep-all; overflow-wrap: break-word; background: #fff; }
a { color: inherit; text-decoration: none; }
.theme-service { --accent: #2354af; --tint: #eef3fb; }
.theme-ai { --accent: #167367; --tint: #ebf5f3; }
.theme-robotics { --accent: #975025; --tint: #f8f0ea; }
.theme-cv { --accent: #142a41; }
.page { width: 210mm; height: 297mm; padding: 12mm 17mm 10mm; display: flex; flex-direction: column; overflow: hidden; break-after: page; }
.page:last-child { break-after: auto; }
.top { display: flex; justify-content: space-between; align-items: baseline; font-size: 7.5pt; color: #53667b; padding-bottom: 2.2mm; border-bottom: 0.35mm solid var(--accent); }
.top strong { color: #142a41; font-weight: 700; }
.top span { color: var(--accent); font-weight: 500; }
.content { flex: 1; min-height: 0; overflow: hidden; padding-top: 6.5mm; }
.foot { display: flex; justify-content: space-between; align-items: center; gap: 6mm; font-size: 7.5pt; color: #53667b; padding-top: 2.4mm; border-top: 0.25mm solid #d8e0e8; }
.foot .links { display: flex; flex-wrap: wrap; gap: 1mm 4.5mm; }
.foot .links a { color: var(--accent); font-weight: 500; }
.foot .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
h1 { font-size: 19pt; line-height: 1.28; color: #142a41; font-weight: 700; letter-spacing: -0.01em; }
.meta { margin-top: 1.4mm; font-size: 8.3pt; color: #53667b; }
.meta span + span::before { content: "/"; margin: 0 1.8mm; color: #a3b0bd; }
.role { margin-top: 4mm; display: grid; grid-template-columns: 17mm 1fr; gap: 2.5mm; padding: 3.2mm 4mm; background: var(--tint); border-left: 0.9mm solid var(--accent); border-radius: 0 1.2mm 1.2mm 0; }
.role b { color: var(--accent); font-size: 8.3pt; font-weight: 700; line-height: 1.75; }
.role p { color: #142a41; font-size: 8.9pt; }
.figs { margin-top: 4.5mm; display: flex; flex-direction: column; gap: 3mm; }
.row { display: flex; gap: 3.5mm; align-items: flex-start; }
.row figure { flex: var(--ratio) 1 0; min-width: 0; }
.row figure.side { display: grid; grid-template-columns: var(--image) 1fr; column-gap: 4mm; align-items: end; }
.row figure.side figcaption { margin: 0; }
.reading figure.float { float: right; margin: 3mm 0 2mm 5mm; }
.reading section { display: flow-root; }
.keep { white-space: nowrap; }
figure img { display: block; width: 100%; height: auto; border-radius: 1mm; outline: 0.2mm solid rgba(36, 59, 80, 0.14); outline-offset: -0.2mm; }
figcaption { margin-top: 1.2mm; font-size: 7.2pt; line-height: 1.5; color: #53667b; }
.reading { margin-top: 4mm; }
.reading section { padding: 2.3mm 0 2.5mm; border-top: 0.25mm solid #d8e0e8; }
.reading h2 { font-size: 9.4pt; line-height: 1.5; color: #142a41; font-weight: 700; margin-bottom: 0.6mm; }
.tags { clear: both; margin-top: 0; padding-top: 2.6mm; border-top: 0.25mm solid #d8e0e8; display: flex; gap: 3mm; font-size: 8.3pt; color: #142a41; }
.tags b { color: var(--accent); font-weight: 700; }
.cover .content { padding-top: 26mm; }
.eyebrow { font-size: 11pt; color: var(--accent); font-weight: 700; }
.name { font-size: 40pt; line-height: 1.15; font-weight: 700; color: #142a41; letter-spacing: -0.02em; margin-top: 1mm; }
.intro { margin-top: 6mm; max-width: 150mm; font-size: 10.5pt; line-height: 1.75; color: #35475a; }
.contact { margin-top: 7mm; display: grid; grid-template-columns: 17mm 1fr; row-gap: 1.2mm; font-size: 9pt; }
.contact dt { color: #53667b; }
.contact a { color: #142a41; font-weight: 500; }
.toc { margin-top: 20mm; }
.toc h2 { font-size: 11pt; color: #142a41; padding-bottom: 2.4mm; border-bottom: 0.35mm solid #142a41; }
.toc a { display: grid; grid-template-columns: 27mm 1fr 10mm; align-items: baseline; padding: 2.5mm 0; border-bottom: 0.25mm solid #d8e0e8; color: #142a41; font-size: 9.6pt; font-weight: 500; }
.toc .field { font-size: 8pt; font-weight: 700; color: var(--accent); }
.toc .no { text-align: right; color: #53667b; font-weight: 400; font-variant-numeric: tabular-nums; }
.foot span + a { margin-left: 2mm; }
.cv-head { display: flex; gap: 6mm; align-items: center; padding-bottom: 6mm; border-bottom: 0.35mm solid #142a41; }
.cv-head img { width: 21mm; height: 28mm; object-fit: cover; border-radius: 1.2mm; }
.cv-head h1 { font-size: 22pt; }
.cv-role { font-size: 10pt; color: var(--accent); font-weight: 700; }
.cv-contact { margin-top: 2mm; display: flex; gap: 6mm; font-size: 8.8pt; color: #142a41; }
.cv-section { display: grid; grid-template-columns: 30mm 1fr; gap: 4mm; padding: 5mm 0; border-bottom: 0.25mm solid #d8e0e8; }
.cv-section h2 { font-size: 10pt; line-height: 1.6; color: #142a41; font-weight: 700; }
.cv-line { display: grid; grid-template-columns: 30mm 1fr; gap: 3mm; padding: 1.1mm 0; align-items: baseline; }
.cv-line small { font-size: 8.2pt; color: #53667b; font-variant-numeric: tabular-nums; }
.cv-line strong { font-size: 9.3pt; color: #142a41; font-weight: 700; }
.cv-line p { font-size: 8.4pt; color: #53667b; }
.cv-grid { display: grid; grid-template-columns: 1fr 1fr; column-gap: 6mm; }
.cv-grid .cv-line { grid-template-columns: 16mm 1fr; }
.cv-grid strong { font-weight: 500; }
`;

function buildHtml() {
  const total = projects.length + 2;
  const body = [coverPage(total), ...projects.map((p, i) => projectPage(p, i + 2, total)), resumePage(total, total)];
  return { total, html: `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>김현석 개발자 포트폴리오</title><style>${css}</style></head><body>${body.join("\n")}</body></html>` };
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

function findBrowser() {
  const candidates = [
    process.env.PDF_BROWSER,
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/microsoft-edge"
  ].filter(Boolean);
  const found = candidates.find(path => existsSync(path));
  if (!found) throw new Error("Edge나 Chrome을 찾지 못했습니다. PDF_BROWSER에 실행 파일 경로를 지정하세요.");
  return found;
}

async function connect(url) {
  const ws = new WebSocket(url);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error("DevTools 연결 실패")); });
  let id = 0;
  const pending = new Map();
  const waiters = [];
  ws.onmessage = event => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
    } else if (msg.method) {
      for (const w of waiters.filter(w => w.method === msg.method)) { waiters.splice(waiters.indexOf(w), 1); w.res(msg.params); }
    }
  };
  return {
    send: (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); }),
    once: method => new Promise(res => waiters.push({ method, res })),
    close: () => ws.close()
  };
}

async function render(html, total) {
  const work = join(root, ".work", "pdf");
  mkdirSync(work, { recursive: true });
  const htmlFile = join(work, "portfolio.html");
  writeFileSync(htmlFile, html);

  const profile = mkdtempSync(join(tmpdir(), "portfolio-pdf-"));
  const args = ["--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", "--disable-extensions", "--allow-file-access-from-files", `--user-data-dir=${profile}`, "--remote-debugging-port=0", "about:blank"];
  const browser = spawn(findBrowser(), args, { stdio: "ignore" });
  let port;
  try {
    for (let i = 0; i < 150 && !port; i++) {
      const file = join(profile, "DevToolsActivePort");
      if (existsSync(file)) port = readFileSync(file, "utf8").split("\n")[0].trim();
      if (!port) await sleep(100);
    }
    if (!port) throw new Error("브라우저 DevTools 포트를 찾지 못했습니다.");
    const target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === "page");
    const cdp = await connect(target.webSocketDebuggerUrl);
    const evaluate = async expression => {
      const { result, exceptionDetails } = await cdp.send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
      if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text);
      return result.value;
    };

    await cdp.send("Page.enable");
    await cdp.send("Emulation.setEmulatedMedia", { media: "print" });
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 794, height: 1123, deviceScaleFactor: 1.5, mobile: false });
    const loaded = cdp.once("Page.loadEventFired");
    await cdp.send("Page.navigate", { url: pathToFileURL(htmlFile).href });
    await loaded;
    await evaluate(`(async () => {
      await document.fonts.ready;
      // WebP는 PDF 안에서 무손실로 다시 압축돼 파일이 커진다. 긴 변 2000px 이하의 JPEG로 바꿔 넣는다.
      for (const img of document.images) {
        await img.decode();
        const scale = Math.min(1, 2000 / Math.max(img.naturalWidth, img.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.naturalWidth * scale);
        canvas.height = Math.round(img.naturalHeight * scale);
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        img.src = canvas.toDataURL("image/jpeg", 0.9);
        await img.decode();
      }
    })()`);

    // 글꼴이 대체되지 않았는지 확인한다.
    await cdp.send("DOM.enable");
    await cdp.send("CSS.enable");
    const { root: doc } = await cdp.send("DOM.getDocument");
    for (const selector of ["h1", ".reading p", ".name"]) {
      const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: doc.nodeId, selector });
      const { fonts } = await cdp.send("CSS.getPlatformFontsForNode", { nodeId });
      if (!fonts.every(f => f.isCustomFont && f.familyName.startsWith(font))) throw new Error(`${font} 대신 ${fonts.map(f => f.familyName).join(", ")} 글꼴이 쓰였습니다.`);
    }

    // 쪽마다 본문이 넘치지 않는지 확인하고 남는 높이(mm)를 보고한다.
    const report = await evaluate(`[...document.querySelectorAll(".page")].map((page, i) => {
      const box = page.querySelector(".content");
      const r = box.getBoundingClientRect();
      const bottom = Math.max(...[...box.querySelectorAll("*")].map(el => el.getBoundingClientRect().bottom));
      const wide = [...box.querySelectorAll("*")].find(el => el.getBoundingClientRect().right > r.right + 1);
      return { page: i + 1, free: Math.round((r.bottom - bottom) * 25.4 / 96 * 10) / 10, wide: wide ? wide.outerHTML.slice(0, 80) : "" };
    })`);
    for (const { page, free, wide } of report) console.log(`${pad(page)}쪽 남는 높이 ${free}mm${wide ? " (가로 넘침: " + wide + ")" : ""}`);
    if (previewDir) {
      mkdirSync(previewDir, { recursive: true });
      const rects = await evaluate(`[...document.querySelectorAll(".page")].map(p => { const r = p.getBoundingClientRect(); return [r.x + scrollX, r.y + scrollY, r.width, r.height]; })`);
      for (const [i, [x, y, width, height]] of rects.entries()) {
        const { data } = await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x, y, width, height, scale: 1 } });
        writeFileSync(join(previewDir, `page-${pad(i + 1)}.png`), Buffer.from(data, "base64"));
      }
      console.log("미리보기 저장: " + previewDir);
    }

    const bad = report.filter(r => r.free < 0 || r.wide);
    if (bad.length) throw new Error("본문이 넘친 쪽: " + bad.map(r => r.page).join(", "));
    if (report.length !== total) throw new Error(`쪽 수가 ${report.length}쪽입니다. ${total}쪽이어야 합니다.`);

    // 화면 크기 지정을 풀어야 인쇄가 멈추지 않는다. 결과는 스트림으로 나눠 읽는다.
    await cdp.send("Emulation.clearDeviceMetricsOverride");
    console.log("PDF 출력 시작");
    const printed = cdp.send("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0, transferMode: "ReturnAsStream" });
    let timer;
    const limit = new Promise((_, rej) => { timer = setTimeout(() => rej(new Error("PDF 출력이 2분 안에 끝나지 않았습니다.")), 120000); });
    const { stream } = await Promise.race([printed, limit]).finally(() => clearTimeout(timer));
    const chunks = [];
    for (let eof = false; !eof;) {
      const chunk = await cdp.send("IO.read", { handle: stream, size: 1 << 20 });
      chunks.push(Buffer.from(chunk.data, chunk.base64Encoded ? "base64" : "latin1"));
      eof = chunk.eof;
    }
    await cdp.send("IO.close", { handle: stream });
    const pdf = Buffer.concat(chunks);
    const pageCount = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length;
    if (pageCount !== total) throw new Error(`PDF 쪽 수가 ${pageCount}쪽입니다. ${total}쪽이어야 합니다.`);
    writeFileSync(output, pdf);
    console.log(`PDF 저장: ${output} (${total}쪽, ${Math.round(pdf.length / 1024)}KB)`);

    cdp.close();
    try {
      const { webSocketDebuggerUrl } = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
      await Promise.race([(await connect(webSocketDebuggerUrl)).send("Browser.close"), sleep(1500)]);
    } catch {}
  } finally {
    browser.kill();
    for (let i = 0; i < 20; i++) {
      try { rmSync(profile, { recursive: true, force: true }); break; } catch { await sleep(250); }
    }
  }
}

const { html, total } = buildHtml();
await render(html, total);
