// Pradeep Nath portfolio interactions — no framework required.
const $ = (selector, root = document) => root.querySelector(selector);

// Footer year
$("#year").textContent = new Date().getFullYear();

// Mobile navigation
const menuToggle = $("#menuToggle");
const nav = $("#nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Rotating role text
const roles = [
  "Computer Engineering Student",
  "Software Development",
  "Linux & Open-Source",
  "Web Technologies"
];
const roleTarget = $("#typedRole");
let roleIndex = 0, charIndex = roles[0].length, deleting = false;
function typeRole() {
  const current = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    roleTarget.textContent = current.slice(0, charIndex);
    if (charIndex >= current.length) {
      deleting = true;
      setTimeout(typeRole, 1500);
      return;
    }
  } else {
    charIndex--;
    roleTarget.textContent = current.slice(0, charIndex);
    if (charIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 35 : 65);
}
setTimeout(typeRole, 1700);

// Reveal elements when they enter the viewport
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Back to top
const backToTop = $("#backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Subtle Matrix rain background
const canvas = $("#matrix");
const ctx = canvas.getContext("2d");
let width = 0, height = 0, columns = 0, drops = [];
const glyphs = "01アイウエオカキクケコサシスセソタチツテト";
function resizeMatrix() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  columns = Math.ceil(width / 19);
  drops = Array.from({ length: columns }, () => Math.random() * -height / 16);
}
window.addEventListener("resize", resizeMatrix);
resizeMatrix();
let frame = 0;
function drawMatrix() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  frame++;
  if (frame % 2 === 0) {
    ctx.fillStyle = "rgba(5, 9, 6, 0.085)";
    ctx.fillRect(0, 0, width, height);
    ctx.font = "12px JetBrains Mono, monospace";
    for (let i = 0; i < drops.length; i++) {
      const char = glyphs[Math.floor(Math.random() * glyphs.length)];
      const x = i * 19, y = drops[i] * 16;
      ctx.fillStyle = Math.random() > 0.97 ? "#c8ffd6" : "#39d96e";
      ctx.fillText(char, x, y);
      if (y > height && Math.random() > 0.978) drops[i] = 0;
      drops[i] += 0.35;
    }
  }
  requestAnimationFrame(drawMatrix);
}
drawMatrix();

// Terminal: safe, simulated commands only; never executes shell commands.
const terminalForm = $("#terminalForm");
const terminalInput = $("#terminalInput");
const terminalOutput = $("#terminalOutput");
const commandMap = {
  help: () => `Available commands:\n  help       Show this command list\n  about      Learn about Pradeep\n  skills     View technical interests\n  projects   List featured projects\n  contact    Show contact links\n  date       Show the current local date\n  clear      Clear the console`,
  about: () => `Pradeep Nath\nComputer Engineering student interested in software development, databases, Linux, open source and geospatial technology.\n\nApproach: Learn → Build → Test → Improve.`,
  skills: () => `Programming : C, C++, Java, Python, JavaScript\nWeb         : HTML, CSS, JavaScript\nDatabase    : MySQL, SQL\nTools       : Linux, Ubuntu, Git, GitHub, VS Code\n\nThis list reflects the technologies presented on this portfolio.`,
  projects: () => `01  LIMS — Laboratory Information Management System\n    https://github.com/PradeepNath1/LIMS\n\n02  Personal Portfolio\n    https://PradeepNath1.github.io`,
  contact: () => `Email    : pradeepnath.becomp81@fwu.edu.np\nGitHub   : https://github.com/PradeepNath1\nLinkedIn : https://www.linkedin.com/in/pradeep-nath-437375316/`,
  date: () => new Date().toLocaleString(),
  clear: () => "__CLEAR__"
};
function writeTerminal(text, className = "") {
  const p = document.createElement("p");
  if (className) p.className = className;
  p.textContent = text;
  terminalOutput.appendChild(p);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}
function runCommand(raw) {
  const command = raw.trim().toLowerCase();
  if (!command) return;
  writeTerminal(`visitor@portfolio:~$ ${raw}`, "terminal-muted");
  if (command === "clear") {
    terminalOutput.replaceChildren();
    return;
  }
  const result = commandMap[command];
  if (result) writeTerminal(result());
  else writeTerminal(`Command not found: ${raw}. Type "help" to see available commands.`);
}
terminalForm.addEventListener("submit", event => {
  event.preventDefault();
  runCommand(terminalInput.value);
  terminalInput.value = "";
});
$("#clearTerminal").addEventListener("click", () => terminalOutput.replaceChildren());
document.querySelectorAll("[data-command]").forEach(button => {
  button.addEventListener("click", () => {
    runCommand(button.dataset.command);
    terminalInput.focus();
  });
});

// Load public repository cards from GitHub's public REST API.
async function loadRepositories() {
  const status = $("#repoStatus");
  const list = $("#repoList");
  try {
    const response = await fetch("https://api.github.com/users/PradeepNath1/repos?sort=updated&per_page=6", {
      headers: { "Accept": "application/vnd.github+json" }
    });
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
    const repos = await response.json();
    const visibleRepos = repos.filter(repo => !repo.fork).slice(0, 4);
    status.textContent = `${repos.length} public repositories returned by GitHub.`;
    if (!visibleRepos.length) {
      list.innerHTML = '<span class="repo-loading">No public repositories to display yet. Visit GitHub to explore.</span>';
      return;
    }
    list.replaceChildren();
    visibleRepos.forEach(repo => {
      const article = document.createElement("article");
      article.className = "repo-item";
      const anchor = document.createElement("a");
      anchor.href = repo.html_url;
      anchor.target = "_blank";
      anchor.rel = "noreferrer";
      anchor.textContent = repo.name;
      const description = document.createElement("p");
      description.textContent = repo.description || "Public repository — open to explore the source.";
      const meta = document.createElement("div");
      meta.className = "repo-meta";
      meta.textContent = `${repo.language || "CODE"}  ·  ★ ${repo.stargazers_count}  ·  FORKS ${repo.forks_count}`;
      article.append(anchor, description, meta);
      list.append(article);
    });
  } catch (error) {
    status.textContent = "Live repository data is temporarily unavailable.";
    list.innerHTML = '<span class="repo-loading">Open <a class="text-link" href="https://github.com/PradeepNath1?tab=repositories" target="_blank" rel="noreferrer">GitHub repositories ↗</a> to view current projects.</span>';
    console.info("Repository feed unavailable:", error.message);
  }
}
loadRepositories();
