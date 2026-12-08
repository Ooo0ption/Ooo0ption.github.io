/**
 * ============================================================================
 * 个人主页内容配置文件 (data.js)
 * ============================================================================
 * 以后修改主页内容只需要改这个文件，不需要改 index.html！
 * - 改文字：直接修改对应引号里的内容
 * - 增删条目：复制或删除数组 [ ... ] 里的一个 { ... } 块即可
 * - 隐藏整个板块：把对应数组清空为 [] 或删除该字段，页面会自动隐藏该板块与导航项
 */

window.SITE_DATA = {
  // 1. 网站基础信息
  site: {
    title: "Yijia Fang",
    description:
      "Personal academic homepage of Yijia Fang, CS PhD student at HKUST — Privacy-Preserving Computation, Privacy-Preserving Protocols, Applied Cryptography, and AI Security.",
    brand: "yijiafang.github.io",
    cvUrl: "", // TODO: 填入你的简历链接，例如 "assets/CV.pdf"
    copyright: "© 2026 Yijia Fang",
    lastUpdated: "Dec 2026",
  },

  // 2. 个人简介 (About)
  profile: {
    avatar: "assets/avatar.jpg", // 头像图片路径（留空则显示下方字母徽标）
    monogram: "YF",
    monogramSub: "CRYPTO · PRIVACY",
    location: "Hong Kong",
    email: "yfangbs@connect.ust.hk",
    name: "Yijia Fang",
    nameCn: "", // 如需显示中文名可填写
    // subtitle: [
    //   { text: "Ph.D. Student in Computer Science @ " },
    //   {
    //     text: "The Hong Kong University of Science and Technology (HKUST)",
    //     url: "https://hkust.edu.hk/",
    //   },
    // ],
    // 个人简介段落（支持 **加粗** 和 [文字](链接)）
    bio: [
      "Hi!!! I am a Ph.D. student in Computer Science at **HKUST**. My research interests lie in **Authentication**, **Applied Cryptography**, and **LLM Governance**.",
      "Currently, I am focusing on real-world model quality issues in third-party and relay LLM APIs. As our current solution, we have proposed **[KBF](#projects)** for black-box LLM API auditing, with more related work upcoming.",
      "Previously, I received my M.S. and B.S. from **Beihang University**.",
    ],
    // 研究方向标签（color 可选 "blue" 或 "pink"）
    interests: [
      { label: "Authentication", color: "blue" },
      { label: "Applied Cryptography", color: "pink" },
      { label: "LLM Governance", color: "blue" },
    ],
    // 社交与学术链接（TODO: 替换为真实主页链接；不需要的直接删掉这一行）
    links: [
      {
        label: "Google Scholar",
        url: "https://scholar.google.com/citations?user=YrQCVbIAAAAJ&hl=en&oi=ao",
      },
      { label: "GitHub", url: "https://github.com/Ooo0ption" },
    ],
  },

  // 3. 论文发表 (Publications)
  publications: [
    {
      badges: [
        { text: "NDSS 2027", color: "blue" },
        { text: "Oral ·3 Badges", color: "pink" },
      ],
      title: "OrionLink: Single Sign-On with Oblivious Identity Brokers",
      authors: "**Y. Fang**, B. Li, L. Jin, J. Lin, M. Zhou, Z. Zhang, L. Li, Q. Wu",
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2610.41323" },
        { label: "Artifact / Code", url: "https://github.com/Ooo0ption/Orionlink" },
      ],
      bibtex: `@inproceedings{fang2027orionlink,
  title     = {OrionLink: Single Sign-On with Oblivious Identity Brokers},
  author    = {Fang, Y. and Li, B. and Jin, L. and Lin, J. and Zhou, M. and Zhang, Z. and Li, L. and Wu, Q.},
  booktitle = {Network and Distributed System Security Symposium (NDSS)},
  year      = {2027}
}`,
    },
    {
      badges: [{ text: "arXiv 2026", color: "blue" }],
      title:
        "KBF: Knowledge Boundary as Fingerprint for Language Model and Black-Box API Auditing",
      authors: "**Y. Fang**, Y. Feng, B. Li, M. Zhou",
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2605.29524" },
        { label: "Code", url: "https://github.com/Ooo0ption/KBF" },
      ],
      bibtex: `@article{fang2026kbf,
  title   = {KBF: Knowledge Boundary as Fingerprint for Language Model and Black-Box API Auditing},
  author  = {Fang, Y. and Feng, Y. and Li, B. and Zhou, M.},
  journal = {arXiv preprint arXiv:2605.29524},
  year    = {2026}
}`,
    },
    {
      badges: [
        { text: "ACSAC 2024", color: "blue" },
        { text: "Oral · 3 Badges", color: "pink" },
      ],
      title:
        "FreeAuth: Privacy-Preserving Email Ownership Authentication with Verification-Email-Free",
      authors: "**Y. Fang**, B. Li, J. Xiao, B. Qin, Z. Zhang, Q. Wu",
      links: [
        { label: "Paper", url: "#" },
        { label: "Artifact / Code", url: "#" },
      ],
      bibtex: `@inproceedings{fang2024freeauth,
  title     = {FreeAuth: Privacy-Preserving Email Ownership Authentication with Verification-Email-Free},
  author    = {Fang, Y. and Li, B. and Xiao, J. and Qin, B. and Zhang, Z. and Wu, Q.},
  booktitle = {2024 Annual Computer Security Applications Conference (ACSAC)},
  pages     = {336--352},
  address   = {Honolulu, HI, USA},
  year      = {2024}
}`,
    },
  ],

  // 4. 开源项目 (Open-Source Projects — 动态交互卡片)
  projects: [
    {
      name: "KBF",
      tagline: "Black-Box LLM API Auditing & Fingerprinting",
      badge: { text: "API Auditing", color: "pink" },
      description:
        "A black-box auditing tool that fingerprints LLMs via their **knowledge boundary** to detect silent model swaps, hidden downgrades, and unauthorized API wrappers.",
      update: {
        label: "Nov 2026 Update",
        text: "Added new reference probes for **Claude Fable 5.2 and GPT Astra 6.2** and updated the default contrast model to **google/gemini-2.5-flash-lite**.",
      },
      links: [
        { label: "Website →", url: "#" }, // TODO: 填入 KBF Website 链接
        { label: "Desktop →", url: "#" }, // TODO: 填入 KBF Desktop 下载/发布链接
        { label: "GitHub →", url: "https://github.com/Ooo0ption/KBF" },
        { label: "arXiv →", url: "https://arxiv.org/abs/2605.29524" },
      ],
    },
  ],

  // 5. 学术活动与演讲 (Activities)
  activitiesNote:
    "Always happy to chat — hope to meet you in person at the venue!",
  activities: [
    {
      status: "upcoming", // "upcoming" 显示即将参加高亮徽章，"past" 显示已参加徽章
      date: "2027",
      event: "NDSS 2027",
      location: "Seoul, South Korea",
      title: "OrionLink: Single Sign-On with Oblivious Identity Brokers",
      note: "Will be attending NDSS 2027 in Seoul — feel free to reach out and say hi!",
    },
    {
      status: "past",
      date: "ASIACRYPT",
      event: "CATE Workshop @ ASIACRYPT",
      location: "Workshop Talk",
      title: "LLM Fingerprinting",
      note: "Delivered a talk on language model fingerprinting and black-box API auditing.",
    },
  ],

  // 6. 教育与经历 (Education & Experience)
  experience: [
    {
      period: "2026.09 — Present",
      role: "Doctor of Philosophy in Computer Science",
      badge: { text: "Education", color: "blue" },
      organization:
        "The Hong Kong University of Science and Technology (HKUST) · Hong Kong",
    },
    {
      period: "2025.10 — 2026.04",
      role: "Visiting Student",
      badge: { text: "Exchange", color: "pink" },
      organization: "Nanyang Technological University (NTU) · Singapore",
    },
    {
      period: "2025.02 — 2025.05",
      role: "Data Privacy & Security Intern",
      badge: { text: "Internship", color: "pink" },
      organization: "ByteDance Ltd. · Beijing, China",

    },
    {
      period: "2023.09 — 2026.06",
      role: "Master of Science",
      badge: { text: "Education", color: "blue" },
      organization: "Beihang University · Beijing, China",
    },
    {
      period: "2018.09 — 2023.06",
      role: "Bachelor of Science",
      badge: { text: "Education", color: "blue" },
      organization: "Beihang University · Beijing, China",
    },
  ],

  // 8. 荣誉 (Honors)
  honors: [
    {
      year: "2024",
      title: "**National Scholarship**",
    },
    {
      year: "2023, 2026",
      title: "**Beijing Outstanding Graduate** (Top 5%)",
    },
  ],

  // 9. 除了科研之外 (Beyond Research)
  life: [
    {
      icon: "🏃‍♀️",
      label: "Sports",
      color: "blue",
      text: "In my free time, I love playing badminton 🏸 and tennis 🎾.",
    },
    {
      icon: "✈️",
      label: "Travel",
      color: "pink",
      text: "I enjoy traveling ✈️ and exploring new places 🗺️ around the world.",
    },
  ],
};
