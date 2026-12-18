"use client";

import { useEffect, useState } from "react";
import "./conference.css";

const registrationUrl = "https://www.wjx.top/vm/tN65GTj.aspx";
const handbookUrl = "/conference/ANative-Workshop-2026-Handbook.pdf";
const venueEn = "Room 1028, School of Computer Science and Technology, Huazhong University of Science and Technology, Wuhan";
const venueZh = "华中科技大学计算机科学与技术学院 1028 会议室，武汉";

const people = [
  {
    name: "Iadh Ounis", nameZh: "Iadh Ounis",
    title: "Head of School of Computing Science · Professor of Information Retrieval, University of Glasgow",
    titleZh: "格拉斯哥大学计算机科学学院院长、信息检索教授",
    bio: "Works on information retrieval, recommender systems, and large-scale search, including the Terrier research platform.",
    bioZh: "研究信息检索、推荐系统和大规模搜索技术，领导 Terrier 研究团队。",
    photo: "/conference/iadh-ounis.jpg", url: "https://www.gla.ac.uk/schools/computing/staff/iadhounis/",
  },
  {
    name: "Ke Yuan", nameZh: "袁可",
    title: "Professor, University of Glasgow",
    titleZh: "格拉斯哥大学教授",
    bio: "Applies machine learning to computational pathology, cancer evolution, and biomedical research.",
    bioZh: "利用机器学习、病理图像和基因组数据研究癌症演化及生物医学问题。",
    photo: "/conference/ke-yuan.jpg", url: "https://www.gla.ac.uk/schools/cancersciences/staff/keyuan/",
  },
  {
    name: "Zhaochun Ren", nameZh: "任昭春",
    title: "Associate Professor, Leiden University",
    titleZh: "莱顿大学副教授",
    bio: "Studies generative and conversational information retrieval, language models, and agents for complex information needs.",
    bioZh: "研究生成式与对话式信息检索、大语言模型，以及处理复杂信息需求的智能体。",
    photo: "/conference/zhaochun-ren.jpeg", url: "https://renzhaochun.github.io/",
  },
  {
    name: "Xi Zhang", nameZh: "张曦",
    title: "PhD Researcher, University of Glasgow",
    titleZh: "格拉斯哥大学博士研究生",
    bio: "Builds self-evolving agents and automated research systems that learn alongside human scientists.",
    bioZh: "研究自进化智能体与自动科研系统，构建能够与研究者共同进化的 AI 科学家。",
    photo: "/team/xi.webp", url: "https://x-izhang.github.io/",
  },
  {
    name: "Zhaohan Meng", nameZh: "孟昭含",
    title: "PhD Researcher, University of Glasgow · Visiting Research Scholar, Harvard Medical School",
    titleZh: "格拉斯哥大学博士研究生 · 哈佛医学院访问研究学者",
    bio: "Studies scientific agents, biomedical AI, and knowledge-driven approaches to drug discovery.",
    bioZh: "研究面向科学发现的智能体、生物医学 AI，以及知识驱动的药物发现。",
    photo: "/conference/zhaohan-meng.jpg", url: "https://zhaohanm.github.io/",
  },
  {
    name: "Fajie Yuan", nameZh: "原发杰",
    title: "Assistant Professor, Westlake University",
    titleZh: "西湖大学助理教授",
    bio: "Develops protein language models and AI methods for life science.",
    bioZh: "研究蛋白质语言模型与面向生命科学的人工智能方法。",
    photo: "/conference/fajie-yuan.jpg", url: "https://en.westlake.edu.cn/faculty/fajie-yuan.html",
  },
  {
    name: "Peijie Zhou", nameZh: "周沛劼",
    title: "Assistant Professor, Peking University",
    titleZh: "北京大学助理教授",
    bio: "Studies computational systems biology and single-cell models of complex biological systems.",
    bioZh: "研究计算系统生物学与复杂生物系统的单细胞建模。",
    photo: "/conference/peijie-zhou.jpg", url: "https://www.aais.pku.edu.cn/info/1653/3721.htm",
  },
  {
    name: "Zhikang Wang", nameZh: "王智康",
    title: "Assistant Professor, Fudan University",
    titleZh: "复旦大学助理教授",
    bio: "Works on spatial omics and computational pathology.",
    bioZh: "研究空间组学与计算病理学。",
    photo: "/conference/zhikang-wang.jpg", url: "https://faculty.fudan.edu.cn/WangZhikang/zh_CN/index.htm#skxx",
  },
  {
    name: "Lei Zhang", nameZh: "张磊",
    title: "Professor of Trustworthy Systems, University of Glasgow",
    titleZh: "格拉斯哥大学可信系统教授",
    bio: "Studies trustworthy connected systems, distributed consensus, and collaboration among autonomous agents.",
    bioZh: "研究可信互联系统、分布式共识及自主智能体协作。",
    photo: "/conference/lei-zhang.png", url: undefined,
  },
  {
    name: "Haibin Ling", nameZh: "凌海滨",
    title: "Chair Professor · IEEE Fellow, Westlake University",
    titleZh: "西湖大学讲席教授、IEEE Fellow",
    bio: "Studies computer vision, medical image analysis, and AI for Science.",
    bioZh: "研究计算机视觉、医学影像分析与科学人工智能。",
    photo: "/conference/haibin-ling.jpg", url: "https://www.westlake.edu.cn/faculty/haibin-ling.html#1",
  },
] as const;

const familyName = (name: string) => name.split(" ").at(-1) ?? name;
const leadershipRank = (title: string) =>
  title.includes("Head of School") || title.includes("Dean") ? 0 : 1;
const academicRank = (title: string) => {
  if (title.startsWith("Chair Professor")) return 0;
  if (title.startsWith("Professor")) return 1;
  if (title.startsWith("Reader") || title.startsWith("Associate Professor")) return 2;
  if (title.startsWith("Assistant Professor")) return 3;
  if (title.startsWith("Lecturer")) return 4;
  if (title.startsWith("PhD Researcher")) return 5;
  return 6;
};
const orderedPeople = [...people].sort((a, b) =>
  leadershipRank(a.title) - leadershipRank(b.title) ||
  academicRank(a.title) - academicRank(b.title) ||
  familyName(a.name).localeCompare(familyName(b.name), "en") ||
  a.name.localeCompare(b.name, "en")
);

const themes = [
  { title: "Scientific knowledge and retrieval", titleZh: "科学知识与检索" },
  { title: "Collaboration and self-evolution", titleZh: "协同与自进化" },
  { title: "AI-native scientific discovery", titleZh: "AI 原生科学发现" },
  { title: "Experiments and evidence", titleZh: "实验与证据验证" },
] as const;

const morningAgenda = [
  { time: "08:30–09:00", en: "Registration, group photo and poster viewing", zh: "签到、合影与海报交流" },
  { time: "09:00–09:15", en: "Opening and introduction to ANative", zh: "开幕及 ANative 介绍", speaker: "Zaiqiao Meng", speakerZh: "蒙在桥" },
  { time: "09:15–10:00", en: "Will We All Soon Have a Personal AI Investment Advisor? From Recommendation to Human-AI Collaboration", zh: "我们是否即将拥有个人 AI 投资顾问？从推荐到人机协作", speaker: "Iadh Ounis", speakerZh: "Iadh Ounis" },
  { time: "10:00–10:40", en: "Building and Adapting Virtual Cell Dynamical Models with CellCompass", zh: "利用 CellCompass 构建与适配虚拟细胞动力学模型", speaker: "Peijie Zhou", speakerZh: "周沛劼" },
  { time: "10:40–11:00", en: "Tea break", zh: "茶歇" },
  { time: "11:00–11:40", en: "From Connected Agents to Collective Decisions: Consensus, Coordination, and Collective Intelligence", zh: "从互联智能体到集体决策：共识、协调与群体智能", speaker: "Lei Zhang", speakerZh: "张磊" },
  { time: "11:40–12:10", en: "Dive into RSI: How AI Learns to Improve Itself", zh: "深入 RSI：AI 如何学会改进自己", speaker: "Xi Zhang", speakerZh: "张曦" },
  { time: "12:10–13:30", en: "Lunch", zh: "午餐" },
] as const;

const afternoonAgenda = [
  { time: "13:30–14:15", en: "CV4Science: Applications of Computer Vision in Scientific Exploration", zh: "CV4Science：计算机视觉在科学探索中的应用", speaker: "Haibin Ling", speakerZh: "凌海滨" },
  { time: "14:15–14:55", en: "Natural-Language-Guided Protein Search and Design", zh: "自然语言引导的蛋白质搜索与设计", speaker: "Fajie Yuan", speakerZh: "原发杰" },
  { time: "14:55–15:35", en: "Learning the Language of Tissue Without Labels: From H&E to Multiplex Imaging to AI Agents", zh: "无标注学习组织的语言：从 H&E、多重成像到 AI 智能体", speaker: "Ke Yuan", speakerZh: "袁可" },
  { time: "15:35–15:55", en: "Tea break", zh: "茶歇" },
  { time: "15:55–16:30", en: "Bridging 2D and 3D: AI-Driven Integration and Reconstruction of Spatial Multi-omics", zh: "从二维到三维：空间多组学智能整合与重建", speaker: "Zhikang Wang", speakerZh: "王智康" },
  { time: "16:30–17:05", en: "Agentic Information Retrieval", zh: "智能体信息检索", speaker: "Zhaochun Ren", speakerZh: "任昭春" },
  { time: "17:05–17:35", en: "How Biomedical Agents Reason Through Multi-Hop Retrieval and Multi-Turn Medical Dialogue", zh: "生物医学智能体如何推理：从多跳证据检索到多轮医疗问答", speaker: "Zhaohan Meng", speakerZh: "孟昭含" },
  { time: "17:35–17:55", en: "OptHarness: A New Open-Source Framework for Agent Harness Generation and Evolution", zh: "OptHarness：面向智能体 Harness 自动生成与进化的全新开源框架", speaker: "Jinyuan Fang", speakerZh: "房锦源", release: true },
  { time: "17:55–18:00", en: "Closing remarks", zh: "闭幕致辞", speaker: "Zaiqiao Meng", speakerZh: "蒙在桥" },
] as const;

export default function Conference() {
  const [zh, setZh] = useState(false);

  useEffect(() => {
    document.documentElement.lang = zh ? "zh-CN" : "en";
  }, [zh]);

  const t = (en: string, cn: string) => zh ? cn : en;

  return <div className="conference-site">
    <header className="conference-nav">
      <a className="conference-brand" href="/index.html" aria-label="ANative Lab home">
        <img src="/brand/anative-mark.png" width="44" height="44" alt="" />
        <span>ANative <b>Lab</b></span>
      </a>
      <nav className="conference-nav-links" aria-label={t("Workshop navigation", "研讨会导航")}>
        <a href="#overview">{t("Overview", "简介")}</a>
        <a href="#people">{t("Organizer & Participants", "组织方与参会人员")}</a>
        <a href="#programme">{t("Programme", "议程")}</a>
        <a href="#attend">{t("Attend", "参会")}</a>
      </nav>
      <div className="conference-nav-actions">
        <a href="/index.html" aria-label={t("Return to ANative Lab", "返回 ANative Lab 首页")} title={t("Return to ANative Lab", "返回 ANative Lab 首页")}>{t("Return to ANative Lab", "返回 ANative Lab 首页")}</a>
        <button type="button" onClick={() => setZh(value => !value)} aria-label={t("Switch to Chinese", "切换至英文")}>{zh ? "EN" : "中文"}</button>
      </div>
    </header>

    <main>
      <section className="conference-hero" aria-labelledby="conference-title">
        <div className="conference-hero-content">
          <p className="conference-edition">ANative Lab · 2026</p>
          <h1 id="conference-title">{zh ? <>ANative <span>学术研讨会 2026</span></> : "ANative Workshop 2026"}</h1>
          <p className="conference-hero-theme">{t("Agent-Native Research: Multi-Agent Collaboration and Scientific Discovery", "智能体原生科研：多智能体协同与科学发现")}</p>
          <a className="conference-hero-link" href="#programme">{t("View the programme", "查看会议议程")}</a>
        </div>
      </section>

      <section className="conference-facts" aria-label={t("Workshop information", "研讨会信息")}>
        <div><dt>{t("Date & time", "日期与时间")}</dt><dd>{t("21 December 2026 · 08:30–18:00", "2026年12月21日 · 08:30–18:00")}</dd></div>
        <div><dt>{t("Venue", "地点")}</dt><dd>{t(venueEn, venueZh)}</dd></div>
        <div><dt>{t("Programme", "议程")}</dt><dd>{t("10 invited talks · Open-source release", "10 场特邀报告 · 开源项目发布")}</dd></div>
        <div><dt>{t("Registration", "报名")}</dt><dd><a className="conference-registration-link" href={registrationUrl} target="_blank" rel="noopener noreferrer">{t("Register now", "立即报名")}</a></dd></div>
      </section>

      <section className="conference-overview" id="overview" aria-labelledby="conference-overview-title">
        <div className="conference-section-head">
          <h2 id="conference-overview-title">{t("Research focus", "会议主题")}</h2>
        </div>
        <div className="conference-overview-body">
          <p>{t("ANative Workshop 2026 brings together researchers in computing and the life sciences for ten invited talks, an open-source project release, and academic exchange. The programme connects advances in AI agents with practical questions in information retrieval, virtual cells, protein design, spatial multi-omics, and scientific imaging.", "ANative Workshop 2026 汇聚计算机与生命科学领域的研究者，安排十场特邀报告、开源项目发布及学术交流，探讨信息检索、虚拟细胞、蛋白质设计、空间多组学与科学成像等方向中的智能体研究。")}</p>
          <ul className="conference-theme-list">{themes.map(theme => <li key={theme.title}>{zh ? theme.titleZh : theme.title}</li>)}</ul>
        </div>
      </section>

      <section className="conference-people" id="people" aria-labelledby="conference-people-title">
        <div className="conference-people-intro">
          <h2 id="conference-people-title">{t("Organizer & Speakers", "主办方与报告嘉宾")}</h2>
          <p>{t("Ten invited talks across agent systems and scientific discovery.", "十场特邀报告，连接智能体系统与科学发现。")}</p>
        </div>
        <div className="conference-organizer">
          <img src="/brand/anative-mark.png" width="58" height="58" alt="" />
          <div className="conference-organizer-name">
            <span>{t("Organized by", "主办方")}</span>
            <strong>ANative Lab</strong>
          </div>
          <a href="/index.html">{t("Visit ANative Lab", "访问 ANative Lab")}</a>
        </div>
        <h3 className="conference-speaker-label">{t("Invited Speakers", "特邀报告嘉宾")}</h3>
        <div className="conference-people-list">
          {orderedPeople.map(person => <article className="conference-person" key={person.name}>
            {person.photo ? <img className="conference-person-photo" src={person.photo} width="112" height="112" alt={t(`Portrait of ${person.name}`, `${person.nameZh}的照片`)} loading="lazy" /> : <div className="conference-person-photo conference-person-initials" aria-hidden="true">LZ</div>}
            <div className="conference-person-info">
              <div className="conference-person-heading">
                <h3>{person.url ? <a href={person.url} target="_blank" rel="noopener noreferrer">{zh ? person.nameZh : person.name}</a> : zh ? person.nameZh : person.name}</h3>
              </div>
              <p className="conference-person-title">{zh ? person.titleZh : person.title}</p>
              <p className="conference-person-bio">{zh ? person.bioZh : person.bio}</p>
            </div>
          </article>)}
        </div>
        <div className="conference-release-speaker">
          <img src="/team/jinyuan.webp" width="64" height="64" alt={t("Portrait of Jinyuan Fang", "房锦源的照片")} loading="lazy" />
          <div><span>{t("Open-source project release", "开源项目发布")}</span><strong>{t("Jinyuan Fang · OptHarness", "房锦源 · OptHarness")}</strong><p className="conference-release-title">{t("PhD student in Computing Science at the University of Glasgow", "格拉斯哥大学计算机科学博士研究生")}</p><p>{t("A framework for automatic generation and evolution of agent harnesses.", "面向智能体 Harness 自动生成与进化的开源框架。")}</p></div>
        </div>
      </section>

      <section className="conference-programme" id="programme" aria-labelledby="conference-programme-title">
        <div className="conference-programme-heading"><div><p className="conference-kicker">{t("Programme", "会议议程")}</p><h2 id="conference-programme-title">{t("The day's programme", "当日议程")}</h2></div><a href={handbookUrl} download>{t("Download the handbook (PDF)", "下载会议手册（PDF）")}</a></div>
        {[{ en: "Morning session", zh: "上午场", entries: morningAgenda }, { en: "Afternoon session", zh: "下午场", entries: afternoonAgenda }].map(session => <div className="conference-session" key={session.en}>
          <h3>{zh ? session.zh : session.en}</h3>
          <ol>{session.entries.map(item => <li className={`conference-agenda-row${"release" in item ? " is-release" : ""}`} key={item.time}>
            <time>{item.time}</time><div><strong>{zh ? item.zh : item.en}</strong>{"speaker" in item && <span>{zh ? item.speakerZh : item.speaker}</span>}</div>
          </li>)}</ol>
        </div>)}
        <p className="conference-programme-footnote">{t("Talk times include Q&A. Full abstracts and speaker introductions are in the handbook.", "报告时段均含问答。完整摘要和嘉宾简介见会议手册。")}</p>
      </section>

      <section className="conference-attend" id="attend" aria-labelledby="conference-attend-title">
        <div className="conference-attend-title"><p>{t("Attend", "参会")}</p><h2 id="conference-attend-title">{t("Plan to join the conversation.", "期待与你现场交流。")}</h2><p>{t("Complete the registration form to join us.", "填写报名表，预约参会。")}</p><a className="conference-registration-button" href={registrationUrl} target="_blank" rel="noopener noreferrer">{t("Register for the workshop", "报名参加研讨会")}</a></div>
        <dl className="conference-attend-facts">
          <div><dt>{t("Date & time", "日期与时间")}</dt><dd>{t("21 December 2026 · 08:30–18:00", "2026年12月21日 · 08:30–18:00")}</dd></div>
          <div><dt>{t("Venue", "地点")}</dt><dd>{t(venueEn, venueZh)}</dd></div>
          <div><dt>{t("Contact", "联系")}</dt><dd><a className="conference-contact-link" href="mailto:2026612226@hust.edu.cn">2026612226@hust.edu.cn</a></dd></div>
        </dl>
      </section>
    </main>

    <footer className="conference-footer">
      <span>ANative Lab</span>
      <p>{t("Agent-Native Research: Multi-Agent Collaboration and Scientific Discovery", "智能体原生科研：多智能体协同与科学发现")}</p>
      <a href="/index.html">{t("Return to ANative Lab", "返回 ANative Lab 首页")}</a>
    </footer>
  </div>;
}
