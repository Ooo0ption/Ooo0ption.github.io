# 个人主页资料清单与修改说明

所有页面内容已经从 HTML 中抽离到 **[data.js](./data.js)**。  
以后增删论文、项目、活动或修改文字，**只需要编辑 `data.js`**，完全不用碰 `index.html`。

> 提示：
> - 在 `data.js` 里用 `**文字**` 包裹可以自动加粗（例如 `**Y. Fang**`）。
> - 如果不想显示某个板块，直接把 `data.js` 里对应数组清空成 `[]` 或删掉该字段，页面会自动隐藏该板块并重新编号 `01 / 02 / ...`。

---

## 1. 基础信息（`data.js` → `site` & `profile`）

| 字段 | 当前内容 | 备注 |
| --- | --- | --- |
| 网页标题 | Yijia Fang | |
| 姓名 | Yijia Fang | 如需加中文名，填 `profile.nameCn` |
| 头像 | `assets/avatar.jpg` | 已复制到项目 `assets/` 目录 |
| 所在地 | Hong Kong | |
| 邮箱 | `yfangbs@connect.ust.hk` | 页面支持点击一键复制 |
| 状态栏 | CS Ph.D. Student | |
| 副标题 | Ph.D. Student in Computer Science @ The Hong Kong University of Science and Technology (HKUST) | |
| 个人简介 | 现为 HKUST CS 博士生，研究方向为 Authentication、Applied Cryptography 与 LLM Governance；目前关注真实世界中第三方/中转 LLM API 的模型质量与一致性问题，并介绍了开源检测工具 KBF。 | 见 `data.js` → `profile.bio` |
| 研究方向标签 | Authentication、Applied Cryptography、LLM Governance | 颜色交替为浅蓝/浅粉 |
| 外部链接 | CV.pdf / [Google Scholar](https://scholar.google.com/citations?user=YrQCVbIAAAAJ&hl=en&oi=ao) / [GitHub](https://github.com/Ooo0ption) | CV 待补 |

---

## 2. 论文发表（`data.js` → `publications`）

1. **[NDSS 2027 | 3 Badges]** *OrionLink: Single Sign-On with Oblivious Identity Brokers*
   - 作者：**Y. Fang**, B. Li, L. Jin, J. Lin, M. Zhou, Z. Zhang, L. Li, Q. Wu
   - 链接：[arXiv:2610.41323](https://arxiv.org/abs/2610.41323) · [Artifact / Code](https://github.com/Ooo0ption/Orionlink) · BibTeX（已填）
2. **[arXiv 2026]** *KBF: Knowledge Boundary as Fingerprint for Language Model and Black-Box API Auditing*
   - 作者：**Y. Fang**, Y. Feng, B. Li, M. Zhou
   - 链接：[arXiv:2605.29524](https://arxiv.org/abs/2605.29524) · [Code](https://github.com/Ooo0ption/KBF) · BibTeX（已填）
3. **[ACSAC 2024 | Oral · 3 Badges]** *FreeAuth: Privacy-Preserving Email Ownership Authentication with Verification-Email-Free*
   - 作者：**Y. Fang**, B. Li, J. Xiao, B. Qin, Z. Zhang, Q. Wu
   - 出处：2024 Annual Computer Security Applications Conference (ACSAC), pp. 336–352
   - 链接：Paper（待补）、Artifact / Code（待补）、BibTeX（已填）

---

## 3. 开源项目（`data.js` → `projects`，动态交互卡片）

1. **KBF** (`API Auditing`) — Black-Box LLM API Auditing & Fingerprinting
   - 一句话简介：基于知识边界指纹的黑盒 LLM API 检测工具，用于识别暗中换模型、降级或套壳封装。
   - 最新更新（`Nov 2026 Update`）：新增 **Fable 5.2** 与 **Astra 6.2** 参考探针集，并将默认对比模型升级为 `google/gemini-2.5-flash-lite`。
   - 资源入口：Website（待补）、Desktop（待补）、[GitHub →](https://github.com/Ooo0ption/KBF)、[arXiv →](https://arxiv.org/abs/2605.29524)

---

## 4. 学术活动（`data.js` → `activities` & `activitiesNote`）

底部欢迎语：*Always happy to chat — hope to meet you in person at the venue!*

| 状态 | 时间 | 会议 / 活动 | 地点 | 内容 |
| --- | --- | --- | --- | --- |
| **Upcoming** | 2027 | NDSS 2027 | Seoul, South Korea | OrionLink: Single Sign-On with Oblivious Identity Brokers（期待在首尔会场见面） |
| **Past** | ASIACRYPT | CATE Workshop @ ASIACRYPT | Workshop Talk | LLM Fingerprinting 主题演讲 |

---

## 5. 教育与经历（`data.js` → `experience`）

| 时间 | 标签 | 学位 / 身份 | 机构 | 说明 |
| --- | --- | --- | --- | --- |
| 2026.09 — Present | Education | Doctor of Philosophy in Computer Science | The Hong Kong University of Science and Technology (HKUST) · Hong Kong | |
| 2025.10 — 2026.04 | Exchange | Visiting Student | Nanyang Technological University (NTU) · Singapore | Academic exchange and collaborative research on applied cryptography and language model security. |
| 2025.02 — 2025.05 | Internship | Data Privacy & Security Intern | ByteDance Ltd. · Beijing, China | 豆包/Cici 隐私风险研究、ElasticSearch 密文检索插件、OPAQUE 端到端加密备份 |
| 2023.09 — 2026.06 | Education | Master of Science | Beihang University · Beijing, China | |
| 2018.09 — 2023.06 | Education | Bachelor of Science | Beihang University · Beijing, China | |

---

## 6. 荣誉（`data.js` → `honors`）

- **2024**：National Scholarship
- **2023, 2026**：Beijing Outstanding Graduate (Top 5%)

---

## 7. 除了科研之外（`data.js` → `life`）

- 🏃‍♀️ **Sports**：In my free time, I love playing badminton 🏸 and tennis 🎾.
- ✈️ **Travel**：I enjoy traveling ✈️ and exploring new places 🗺️ around the world.
