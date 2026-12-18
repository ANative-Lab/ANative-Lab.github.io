import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
const styles = await readFile(new URL("../app/redesign.css", import.meta.url), "utf8");
const routes = ["home", "research", "systems", "vision", "people", "workshops", "talks", "blog", "join"];

test("primary navigation uses independent HTML documents", async () => {
  for (const route of routes) {
    const subpage = route === "workshops" || route === "talks" || route === "blog";
    assert.ok(page.includes(subpage ? `href={routeHref("${route}")}` : `["${route}"`), `${route} route is present in the navigation`);
    const file = route === "home" ? "index" : route;
    const html = await readFile(new URL(`../github-pages/${file}.html`, import.meta.url), "utf8");
    assert.match(html, /main\.tsx/);
    await access(new URL(`../dist-pages/${file}.html`, import.meta.url));
  }
  assert.match(page, /function resolvePage\(path:string\):PageName/);
  assert.match(page, /resolvePage\(window\.location\.pathname\)/);
  assert.match(page, /aria-current=\{page===id\?"page":undefined\}/);
  assert.match(page, /href=\{routeHref\(id as PageName\)\}/);
  assert.doesNotMatch(page, /href="#(?:top|research|systems|vision|people|activities|contact)"/);
  assert.doesNotMatch(page, /hashchange|navigate\(/);
});

test("Activities is a disclosure with independent pages and a legacy redirect", async () => {
  assert.doesNotMatch(page, /ActivitiesPanel|Back to Activities|routeHref\("activities"\)/);
  assert.match(page, /aria-expanded=\{open\}/);
  assert.match(page, /aria-controls="activities-submenu"/);
  assert.match(page, /group\.addEventListener\("pointerenter",enter\)/);
  const menu = page.slice(page.indexOf("function ActivitiesMenu"), page.indexOf("function LabFilmPanel"));
  assert.ok(menu.indexOf(">Workshops</a>") < menu.indexOf(">Talks</a>"));
  assert.ok(menu.indexOf(">Talks</a>") < menu.indexOf(">Blog</a>"));
  assert.doesNotMatch(menu, />Teaching<\/a>/);
  assert.doesNotMatch(page.slice(page.indexOf('<footer className="footer-v2">')), />Teaching<\/a>/);
  const html = await readFile(new URL("../dist-pages/activities.html", import.meta.url), "utf8");
  assert.match(html, /http-equiv="refresh" content="0;url=workshops.html"/);
  assert.match(page, /page==="workshops"&&<WorkshopsPreview/);
  assert.match(page, /page==="talks"&&<TalksArchive/);
  assert.match(page, /page==="teaching"&&<TeachingArchive/);
  assert.match(page, /page==="blog"&&<BlogArchive/);
});

test("workshop preview shows the handbook's confirmed logistics", async () => {
  const preview = await readFile(new URL("../app/workshops.tsx", import.meta.url), "utf8");
  assert.match(preview, /ANative Workshop 2026/);
  assert.match(preview, /Agent-Native Research: Multi-Agent Collaboration and Scientific Discovery/);
  assert.match(preview, /08:30–18:00/);
  assert.match(preview, /Room 1028, School of Computer Science and Technology/);
  assert.match(preview, /OptHarness/);
  assert.doesNotMatch(preview, /IN PLANNING|Programme to follow|not yet final/);
  assert.doesNotMatch(preview, /↗|↘/);
  assert.match(preview, /https:\/\/www\.wjx\.top\/vm\/tN65GTj\.aspx/);
  assert.match(preview, /Register now/);
  assert.doesNotMatch(preview, /Ke Yuan|Zhaochun Ren|Iadh Ounis|Jeff Z\. Pan/);
});

test("workshop links to a standalone conference preview with local portraits", async () => {
  const [preview, conference, html, legacy] = await Promise.all([
    readFile(new URL("../app/workshops.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/conference.tsx", import.meta.url), "utf8"),
    readFile(new URL("../dist-pages/anative-2026-workshop.html", import.meta.url), "utf8"),
    readFile(new URL("../dist-pages/conference.html", import.meta.url), "utf8"),
  ]);
  assert.match(preview, /href="\/anative-2026-workshop\.html"/);
  assert.match(html, /assets\/anativeWorkshop-[^" ]+\.js/);
  assert.match(html, /ANative Workshop 2026/);
  assert.match(legacy, /url=anative-2026-workshop\.html/);
  for (const name of ["Zaiqiao Meng", "Iadh Ounis", "Ke Yuan", "Zhaochun Ren", "Xi Zhang", "Zhaohan Meng", "Lei Zhang", "Jinyuan Fang", "Fajie Yuan", "Peijie Zhou", "Zhikang Wang", "Haibin Ling"]) {
    assert.ok(conference.includes(name), `${name} appears on the conference page`);
  }
  assert.doesNotMatch(conference, /Siwei Liu|刘思危|Qiang Zhang|Xiao Wang/);
  assert.match(page, /nameEn:"Siwei Liu"/);
  assert.doesNotMatch(conference, /Coming soon|details will be announced when confirmed/);
  assert.match(conference, /08:30–09:00/);
  assert.match(conference, /17:35–17:55/);
  assert.match(conference, /17:55–18:00/);
  assert.match(conference, /Will We All Soon Have a Personal AI Investment Advisor/);
  assert.match(conference, /从推荐到人机协作/);
  assert.match(conference, /无标注学习组织的语言：从 H&amp;E、多重成像到 AI 智能体|无标注学习组织的语言：从 H&E、多重成像到 AI 智能体/);
  assert.match(conference, /从二维到三维：空间多组学智能整合与重建/);
  assert.match(conference, /OptHarness: A New Open-Source Framework/);
  assert.match(conference, /Room 1028, School of Computer Science and Technology/);
  assert.match(conference, /ANative-Workshop-2026-Handbook\.pdf/);
  assert.match(conference, /<h3 className="conference-speaker-label">\{t\("Invited Speakers", "特邀报告嘉宾"\)\}<\/h3>/);
  assert.doesNotMatch(conference, /className="conference-person-(?:role|secondary)"/);
  assert.match(conference, /Head of School of Computing Science · Professor of Information Retrieval, University of Glasgow/);
  assert.match(conference, /Chair Professor · IEEE Fellow, Westlake University/);
  assert.match(conference, /PhD student in Computing Science at the University of Glasgow/);
  assert.match(conference, /格拉斯哥大学计算机科学博士研究生/);
  assert.match(conference, /Huazhong University of Science and Technology, Wuhan/);
  assert.match(conference, /className="conference-organizer"/);
  assert.match(conference, /<strong>ANative Lab<\/strong>/);
  assert.match(conference, /<a href="\/index\.html">\{t\("Visit ANative Lab", "访问 ANative Lab"\)\}/);
  assert.match(conference, /https:\/\/www\.wjx\.top\/vm\/tN65GTj\.aspx/);
  assert.match(conference, /Register for the workshop/);
  assert.match(page, /className="home-event-register"/);
  await access(new URL("../dist-pages/conference/ANative-Workshop-2026-Handbook.pdf", import.meta.url));
  for (const file of ["iadh-ounis.jpg", "ke-yuan.jpg", "zhaochun-ren.jpeg", "zhaohan-meng.jpg", "fajie-yuan.jpg", "peijie-zhou.jpg", "zhikang-wang.jpg", "haibin-ling.jpg", "lei-zhang.png"]) {
    await access(new URL(`../dist-pages/conference/${file}`, import.meta.url));
  }
});

test("EvoScientist seminar opens as its own page with local media and slides", async () => {
  const [talks, detail, html] = await Promise.all([
    readFile(new URL("../app/talks.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/evoscientist-seminar.tsx", import.meta.url), "utf8"),
    readFile(new URL("../dist-pages/evoscientist-seminar.html", import.meta.url), "utf8"),
  ]);
  assert.match(talks, /href="\/evoscientist-seminar\.html"/);
  assert.match(page, /page==="evoscientist-seminar"&&<EvoScientistSeminar/);
  assert.match(detail, /href="\/talks\.html"/);
  assert.match(html, /assets\/main-/);
  assert.match(talks, /seminar-room-edited\.jpg/);
  assert.match(detail, /Edited composite of the seminar/);
  assert.doesNotMatch(detail, /Original unedited EvoScientist seminar photo/);
  for (const file of ["seminar-room-edited.jpg", "speaker-poster.jpg", "EvoScientist-Xi-Zhang-slides.pptx"]) {
    await access(new URL(`../dist-pages/talks/2026-08-18/${file}`, import.meta.url));
  }
});

test("navigation highlighting and page entry motion are available", () => {
  assert.match(page, /data-page=\{page\}/);
  assert.match(styles, /\.nav nav a\.active/);
  assert.match(styles, /route-enter/);
  assert.match(page, /window\.scrollTo\(\{top:0,behavior:"smooth"\}\)/);
});

test("team portraits use compact sizing and available images", async () => {
  assert.match(page, /Portrait of \$\{m\.nameEn\}/);
  const teamStyles = await readFile(new URL("../app/team.css", import.meta.url), "utf8");
  assert.match(teamStyles, /width: 96px/);
  assert.match(teamStyles, /width: 112px/);
  assert.match(teamStyles, /width: 80px/);
  assert.match(page, /className="team-heading"/);
  assert.match(page, /className="team-avatar"/);
  assert.doesNotMatch(page, /className="team-portrait"/);
  assert.doesNotMatch(teamStyles, /radial-gradient|min-height: (430|450)px/);
  assert.doesNotMatch(styles, /\.team-portrait>img\{width:54%/);
  for (const file of ["zaiqiao.webp", "siwei.webp", "jinyuan.webp", "xi.webp", "zhaohan-linkedin.webp"]) {
    await access(new URL(`../public/team/${file}`, import.meta.url));
  }
});

test("all built pages load the shared app entry and CSS", async () => {
  const [entry, ...htmlFiles] = await Promise.all([
    readFile(new URL("../github-pages/main.tsx", import.meta.url), "utf8"),
    ...routes.map((route) => {
      const file = route === "home" ? "index" : route;
      return readFile(new URL(`../dist-pages/${file}.html`, import.meta.url), "utf8");
    }),
  ]);
  assert.match(entry, /\.\.\/app\/redesign\.css/);
  assert.match(entry, /Home \/>/);
  for (const html of htmlFiles) {
    assert.match(html, /assets\/main-/);
    assert.match(html, /<div id="root"><\/div>/);
  }
});
