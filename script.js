// ============================================================================
// 工具函数：HTML 转义与轻量 **加粗** 解析
// ============================================================================
function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderRichText(str = "") {
  return escapeHtml(str)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      const isExternal = /^https?:\/\//i.test(url);
      const targetAttr = isExternal ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${url}" class="inline-link"${targetAttr}>${label}</a>`;
    });
}

function badgeClass(color) {
  if (color === "pink") return "badge-pink";
  if (color === "blue") return "badge-blue";
  return "badge-neutral";
}

function hideSection(sectionId) {
  const sec = document.getElementById(sectionId);
  if (sec) sec.hidden = true;
  document
    .querySelectorAll(`.nav-links a[href="#${sectionId}"], .mobile-nav a[href="#${sectionId}"]`)
    .forEach((a) => (a.hidden = true));
}

function renderTimelineRows(items = []) {
  return items
    .map(
      (item) => `
        <div class="exp-row">
          <div class="exp-date mono">${escapeHtml(item.period)}</div>
          <div class="exp-main">
            <div class="exp-title-line">
              <h3>${escapeHtml(item.role)}</h3>
              ${
                item.badge?.text
                  ? `<span class="badge ${badgeClass(item.badge.color)} mono">${escapeHtml(item.badge.text)}</span>`
                  : ""
              }
            </div>
            ${item.organization ? `<p class="exp-org">${escapeHtml(item.organization)}</p>` : ""}
            ${item.description ? `<p class="exp-desc">${renderRichText(item.description)}</p>` : ""}
          </div>
        </div>
      `
    )
    .join("");
}

// Toast 提示
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

// ============================================================================
// 页面渲染：从 window.SITE_DATA 动态生成所有内容
// ============================================================================
function renderSite() {
  const data = window.SITE_DATA;
  if (!data) return;

  // 1. 基础站点信息
  const site = data.site || {};
  if (site.title) document.title = site.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && site.description) {
    metaDesc.setAttribute("content", site.description);
  }
  document.getElementById("siteBrand").textContent = site.brand || "";
  document.getElementById("footerCopy").textContent = site.copyright || "";
  document.getElementById("footerUpdated").textContent = site.lastUpdated
    ? `Last updated: ${site.lastUpdated}`
    : "";

  const cvLink = document.getElementById("cvLink");
  if (cvLink) {
    if (site.cvUrl) {
      cvLink.href = site.cvUrl;
      cvLink.hidden = false;
    } else {
      cvLink.hidden = true;
    }
  }

  // 2. 渲染 About / Profile
  const p = data.profile || {};
  const subtitleHtml = (p.subtitle || [])
    .map((part) =>
      part.url
        ? `<a href="${escapeHtml(part.url)}" class="inline-link" target="_blank" rel="noopener">${escapeHtml(part.text)}</a>`
        : escapeHtml(part.text)
    )
    .join("");

  const bioHtml = (p.bio || []).map((line) => `<p class="hero-bio">${renderRichText(line)}</p>`).join("");

  const interestsHtml = (p.interests || [])
    .map(
      (item) =>
        `<span class="tag ${item.color === "pink" ? "tag-pink" : "tag-blue"}">${escapeHtml(item.label)}</span>`
    )
    .join("");

  const linksHtml = (p.links || [])
    .filter((l) => l.url)
    .map(
      (l) =>
        `<a href="${escapeHtml(l.url)}" class="btn btn-soft" target="_blank" rel="noopener">${escapeHtml(l.label)}</a>`
    )
    .join("");

  const avatarHtml = p.avatar
    ? `<img src="${escapeHtml(p.avatar)}" alt="${escapeHtml(p.name || "Avatar")}" class="avatar-img" />`
    : `<div class="monogram-box" aria-hidden="true">
         <div class="monogram-ring"></div>
         <span class="monogram-text mono">${escapeHtml(p.monogram || "")}</span>
         <span class="monogram-sub mono">${escapeHtml(p.monogramSub || "")}</span>
       </div>`;

  document.getElementById("about").innerHTML = `
    <div class="hero-avatar">
      ${avatarHtml}
    </div>

    <div class="hero-main">
      <h1 class="hero-title">
        ${escapeHtml(p.name || "")}${p.nameCn ? `<span class="name-cn">${escapeHtml(p.nameCn)}</span>` : ""}
      </h1>

      ${subtitleHtml ? `<p class="hero-subtitle">${subtitleHtml}</p>` : ""}
      ${bioHtml}
      ${interestsHtml ? `<div class="interest-tags">${interestsHtml}</div>` : ""}

      <div class="hero-links">
        ${
          p.email
            ? `<button class="btn btn-primary" id="copyEmailBtn" data-email="${escapeHtml(p.email)}">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <span>${escapeHtml(p.email)}</span>
              </button>`
            : ""
        }
        ${linksHtml}
      </div>
    </div>
  `;

  // 3. 渲染 Publications
  if (Array.isArray(data.publications) && data.publications.length > 0) {
    document.getElementById("pubList").innerHTML = data.publications
      .map((pub, idx) => {
        const bibId = `bib-${idx + 1}`;
        const badgesHtml = (pub.badges || [])
          .map((b) => `<span class="badge ${badgeClass(b.color)} mono">${escapeHtml(b.text)}</span>`)
          .join("");

        const actionLinks = (pub.links || [])
          .filter((l) => l.url)
          .map(
            (l) =>
              `<a href="${escapeHtml(l.url)}" class="inline-action mono" target="_blank" rel="noopener">${escapeHtml(l.label)}</a>`
          )
          .join("");

        const bibBtn = pub.bibtex
          ? `<button class="inline-action mono bibtex-toggle" data-target="${bibId}">BibTeX</button>`
          : "";

        const actionsBlock =
          actionLinks || bibBtn ? `<div class="pub-actions">${actionLinks}${bibBtn}</div>` : "";

        const bibBox = pub.bibtex
          ? `<div class="bibtex-box" id="${bibId}" hidden>
               <button class="copy-bib-btn mono" data-copy="${bibId}">Copy</button>
               <pre class="mono">${escapeHtml(pub.bibtex)}</pre>
             </div>`
          : "";

        return `
          <article class="pub-row">
            <div class="pub-venue">${badgesHtml}</div>
            <div class="pub-content">
              <h3 class="pub-title">${escapeHtml(pub.title)}</h3>
              <p class="pub-authors">${renderRichText(pub.authors)}</p>
              ${actionsBlock}
              ${bibBox}
            </div>
          </article>
        `;
      })
      .join("");
  } else {
    hideSection("publications");
  }

  // 4. 渲染 Open-Source Projects（互动动态卡片）
  if (Array.isArray(data.projects) && data.projects.length > 0) {
    document.getElementById("projectList").innerHTML = data.projects
      .map((proj) => {
        const visualBlock = proj.visual
          ? `<div class="oss-visual" aria-hidden="true">
               <span class="oss-visual-label mono">
                 <span class="live-dot"></span>
                 ${escapeHtml(proj.visualLabel || "")}
               </span>
               ${
                 proj.visual === "radar"
                   ? `<div class="visual-radar">
                        <div class="radar-scan"></div>
                        <div class="radar-boundary"></div>
                        <div class="radar-nodes">
                          <span class="radar-node"></span>
                          <span class="radar-node"></span>
                          <span class="radar-node"></span>
                        </div>
                        <span class="radar-chip mono">KBF</span>
                        <div class="radar-nodes">
                          <span class="radar-node pink"></span>
                          <span class="radar-node pink"></span>
                        </div>
                      </div>`
                   : `<div class="visual-relay">
                        <div class="relay-track"></div>
                        <div class="relay-packet"></div>
                        <span class="relay-box mono">User</span>
                        <span class="relay-box broker mono">Oblivious Broker</span>
                        <span class="relay-box mono">App</span>
                      </div>`
               }
             </div>`
          : "";

        const tagsHtml = (proj.tags || [])
          .map((t) => `<span class="mono">${escapeHtml(t)}</span>`)
          .join("");

        const linksHtml = (proj.links || [])
          .filter((l) => l.url)
          .map(
            (l) =>
              `<a href="${escapeHtml(l.url)}" class="inline-action mono" target="_blank" rel="noopener">${escapeHtml(l.label)}</a>`
          )
          .join("");

        const updateHtml = proj.update
          ? `<div class="oss-update">
               <span class="oss-update-badge mono">${escapeHtml(proj.update.label)}</span>
               <span class="oss-update-text">${renderRichText(proj.update.text)}</span>
             </div>`
          : "";

        return `
          <article class="oss-card">
            ${visualBlock}
            <div class="oss-top">
              <h3 class="oss-title">${escapeHtml(proj.name)}</h3>
              ${
                proj.badge?.text
                  ? `<span class="badge ${badgeClass(proj.badge.color)} mono">${escapeHtml(proj.badge.text)}</span>`
                  : ""
              }
            </div>
            ${proj.tagline ? `<p class="oss-tagline">${escapeHtml(proj.tagline)}</p>` : ""}
            ${proj.description ? `<p class="oss-desc">${renderRichText(proj.description)}</p>` : ""}
            ${updateHtml}
            ${tagsHtml ? `<div class="oss-tags">${tagsHtml}</div>` : ""}
            ${linksHtml ? `<div class="oss-links">${linksHtml}</div>` : ""}
          </article>
        `;
      })
      .join("");
  } else {
    hideSection("projects");
  }

  // 4.5 渲染 Activities
  const activitiesNoteEl = document.getElementById("activitiesNote");
  const activities = data.activities || data.talks;
  const activitiesNote = data.activitiesNote || data.talksNote;
  if (Array.isArray(activities) && activities.length > 0) {
    if (activitiesNoteEl) {
      if (activitiesNote) {
        activitiesNoteEl.textContent = activitiesNote;
      } else {
        activitiesNoteEl.hidden = true;
      }
    }
    document.getElementById("activitiesList").innerHTML = activities
      .map((item) => {
        const isUpcoming = item.status === "upcoming";
        const statusBadge = isUpcoming
          ? `<span class="badge badge-upcoming mono"><span class="pulse-mini"></span>Upcoming</span>`
          : `<span class="badge badge-blue mono">Past</span>`;

        return `
          <div class="talk-row">
            <div class="talk-meta">
              ${statusBadge}
              <span class="talk-date mono">${escapeHtml(item.date || "")}</span>
            </div>
            <div class="talk-content">
              <div class="talk-head">
                <h3>${escapeHtml(item.title)}</h3>
                <span class="talk-venue">${escapeHtml(item.event)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</span>
              </div>
              ${item.note ? `<p class="talk-note">${renderRichText(item.note)}</p>` : ""}
            </div>
          </div>
        `;
      })
      .join("");
  } else {
    hideSection("activities");
  }

  // 5. 渲染 Education & Experience
  if (Array.isArray(data.experience) && data.experience.length > 0) {
    document.getElementById("expList").innerHTML = renderTimelineRows(data.experience);
  } else {
    hideSection("experience");
  }

  // 7. 渲染 Honors
  if (Array.isArray(data.honors) && data.honors.length > 0) {
    document.getElementById("honorsList").innerHTML = data.honors
      .map(
        (item) => `
          <div class="kv-row">
            <div class="kv-label mono">${escapeHtml(item.year || item.label || "")}</div>
            <div class="kv-value">
              ${
                item.title
                  ? `<p>${renderRichText(item.title)}</p>`
                  : (item.lines || []).map((line) => `<p>${renderRichText(line)}</p>`).join("")
              }
            </div>
          </div>
        `
      )
      .join("");
  } else {
    hideSection("honors");
  }

  // 8. 渲染 Beyond Research
  if (Array.isArray(data.life) && data.life.length > 0) {
    document.getElementById("lifeList").innerHTML = data.life
      .map(
        (item) => `
          <div class="life-row">
            <div class="life-pill ${item.color === "pink" ? "life-pill-pink" : "life-pill-blue"}">
              <span class="life-icon" aria-hidden="true">${escapeHtml(item.icon || "✨")}</span>
              <span class="life-label">${escapeHtml(item.label || "")}</span>
            </div>
            <p class="life-text">${renderRichText(item.text || "")}</p>
          </div>
        `
      )
      .join("");
  } else {
    hideSection("life");
  }

  // 自动重新编号可见板块的 01 / 02 / 03 ...
  let idx = 1;
  document.querySelectorAll("main section.section").forEach((sec) => {
    if (!sec.hidden) {
      const eyebrow = sec.querySelector(".section-eyebrow");
      if (eyebrow) eyebrow.textContent = String(idx).padStart(2, "0");
      idx += 1;
    }
  });
}

// ============================================================================
// 交互绑定
// ============================================================================
function bindInteractions() {
  // 1. 一键复制邮箱
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied: ${email}`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  // 2. BibTeX 展开/收起与复制
  document.querySelectorAll(".bibtex-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const box = document.getElementById(btn.dataset.target);
      if (!box) return;
      box.hidden = !box.hidden;
    });
  });

  document.querySelectorAll(".copy-bib-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const box = document.getElementById(btn.dataset.copy);
      const code = box?.querySelector("pre")?.textContent?.trim();
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code);
        showToast("BibTeX copied to clipboard");
      } catch {
        showToast("Failed to copy BibTeX");
      }
    });
  });

  // 3. 移动端导航菜单折叠
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      mobileNav.classList.toggle("open");
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
      });
    });
  }

  // 4. 开源项目卡片 3D 微微倾斜 + 光斑跟随
  document.querySelectorAll(".oss-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -6;
      const ry = ((x / rect.width) - 0.5) * 6;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // 5. 滚动高亮当前导航栏
  const sections = document.querySelectorAll("main section[id]:not([hidden])");
  const navLinks = document.querySelectorAll(".nav-links a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

// 初始化
renderSite();
bindInteractions();
