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

// Interactive Three.js engineering visualization.
function initEngineeringScene() {
  const sceneCanvas = $("#engineeringScene");
  const sceneHint = document.querySelector(".scene-hint");
  if (!sceneCanvas) return;
  if (!window.THREE) {
    sceneHint.textContent = "3D PREVIEW UNAVAILABLE";
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: sceneCanvas,
      alpha: true,
      antialias: true,
      powerPreference: "low-power"
    });
  } catch (error) {
    console.error("Could not initialize the 3D profile:", error);
    sceneHint.textContent = "3D PREVIEW UNAVAILABLE";
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 7.5);
  scene.add(new THREE.AmbientLight(0xb9e8c8, 1.15));
  const keyLight = new THREE.PointLight(0x66e492, 3.2, 14);
  keyLight.position.set(2.5, 2.8, 4);
  scene.add(keyLight);

  const system = new THREE.Group();
  scene.add(system);
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.9, 2),
    new THREE.MeshStandardMaterial({
      color: 0x4c9a67,
      emissive: 0x102e1a,
      metalness: 0.65,
      roughness: 0.28,
      wireframe: true
    })
  );
  system.add(core);

  const innerCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 0),
    new THREE.MeshStandardMaterial({
      color: 0x9be6b2,
      emissive: 0x287a46,
      metalness: 0.45,
      roughness: 0.35,
      transparent: true,
      opacity: 0.76,
      wireframe: true
    })
  );
  system.add(innerCore);

  const orbitMaterial = new THREE.MeshBasicMaterial({
    color: 0x6ab984,
    transparent: true,
    opacity: 0.3,
    wireframe: true
  });
  const orbits = [
    new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.006, 4, 120), orbitMaterial),
    new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.005, 4, 120), orbitMaterial.clone()),
    new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.005, 4, 120), orbitMaterial.clone())
  ];
  orbits[0].rotation.set(0.85, 0.35, 0);
  orbits[1].rotation.set(-0.4, 0.9, 0.55);
  orbits[2].rotation.set(1.2, -0.5, -0.35);
  orbits.forEach(orbit => system.add(orbit));

  const nodeGeometry = new THREE.SphereGeometry(0.055, 12, 12);
  const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0xa2e8b6 });
  const nodes = [];
  for (let index = 0; index < 12; index++) {
    const angle = (index / 12) * Math.PI * 2;
    const radius = index % 2 === 0 ? 2 : 1.65;
    const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
    node.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, Math.sin(angle * 2) * 0.35);
    system.add(node);
    nodes.push(node.position.clone());
  }
  const network = new THREE.BufferGeometry().setFromPoints(nodes);
  system.add(new THREE.LineLoop(
    network,
    new THREE.LineBasicMaterial({ color: 0x568b67, transparent: true, opacity: 0.3 })
  ));

  const grid = new THREE.GridHelper(8, 16, 0x34563d, 0x223629);
  grid.rotation.x = Math.PI / 2;
  grid.position.z = -2.1;
  grid.material.transparent = true;
  grid.material.opacity = 0.19;
  scene.add(grid);

  let targetX = -0.15;
  let targetY = 0.2;
  let pointerX = 0;
  let pointerY = 0;
  let isDragging = false;
  let isVisible = true;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function renderScene() {
    renderer.render(scene, camera);
  }
  function resizeScene() {
    const bounds = sceneCanvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(bounds.width, bounds.height, false);
    camera.aspect = bounds.width / bounds.height;
    camera.updateProjectionMatrix();
    renderScene();
  }

  sceneCanvas.addEventListener("pointerdown", event => {
    isDragging = true;
    pointerX = event.clientX;
    pointerY = event.clientY;
    sceneCanvas.setPointerCapture(event.pointerId);
  });
  sceneCanvas.addEventListener("pointermove", event => {
    if (!isDragging) return;
    targetY += (event.clientX - pointerX) * 0.008;
    targetX += (event.clientY - pointerY) * 0.008;
    pointerX = event.clientX;
    pointerY = event.clientY;
    system.rotation.set(targetX, targetY, 0);
    renderScene();
  });
  sceneCanvas.addEventListener("pointerup", () => { isDragging = false; });
  sceneCanvas.addEventListener("pointercancel", () => { isDragging = false; });
  sceneCanvas.addEventListener("wheel", event => {
    event.preventDefault();
    camera.position.z = THREE.MathUtils.clamp(camera.position.z + event.deltaY * 0.004, 5, 9.5);
    camera.updateProjectionMatrix();
    renderScene();
  }, { passive: false });
  sceneCanvas.addEventListener("keydown", event => {
    const rotationStep = 0.14;
    if (event.key === "ArrowLeft") targetY -= rotationStep;
    else if (event.key === "ArrowRight") targetY += rotationStep;
    else if (event.key === "ArrowUp") targetX -= rotationStep;
    else if (event.key === "ArrowDown") targetX += rotationStep;
    else if (event.key === "+" || event.key === "=") camera.position.z = Math.max(5, camera.position.z - 0.4);
    else if (event.key === "-") camera.position.z = Math.min(9.5, camera.position.z + 0.4);
    else return;
    event.preventDefault();
    system.rotation.set(targetX, targetY, 0);
    camera.updateProjectionMatrix();
    renderScene();
  });
  window.addEventListener("resize", resizeScene);
  new IntersectionObserver(entries => {
    isVisible = entries[0].isIntersecting;
    if (isVisible) renderScene();
  }).observe(sceneCanvas);

  resizeScene();
  if (!reducedMotion) {
    function animateScene() {
      if (isVisible && !isDragging) {
        system.rotation.x += (targetX - system.rotation.x) * 0.035;
        system.rotation.y += (targetY - system.rotation.y) * 0.035 + 0.0014;
        innerCore.rotation.y -= 0.003;
        innerCore.rotation.x += 0.002;
        renderScene();
      }
      requestAnimationFrame(animateScene);
    }
    requestAnimationFrame(animateScene);
  }
}
initEngineeringScene();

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
const commandHistory = [];
let historyIndex = 0;
let historyDraft = "";
const commandMap = {
  help: () => `Available commands:\n  help       Show this command list\n  about      Learn about Pradeep\n  skills     View technical interests\n  projects   List featured projects\n  experience Show education and project milestones\n  contact    Show contact links\n  github     Open Pradeep's GitHub profile\n  cv         Download the CV\n  date       Show the current local date\n  clear      Clear the console`,
  about: () => `Pradeep Nath\nComputer Engineering student interested in software development, databases, Linux, open source and geospatial technology.\n\nApproach: Learn → Build → Test → Improve.`,
  skills: () => `Programming : C, C++, Java, Python, JavaScript\nWeb         : HTML, CSS, JavaScript\nDatabase    : MySQL, SQL\nTools       : Linux, Ubuntu, Git, GitHub, VS Code\n\nThis list reflects the technologies presented on this portfolio.`,
  projects: () => `01  LIMS — Express API and SQLite database\n    https://github.com/PradeepNath1/LIMS\n\n02  Personal Portfolio\n    https://PradeepNath1.github.io`,
  experience: () => `Education : Computer Engineering (in progress)\nProject  : Laboratory Information Management System\n           Express API and SQLite-backed records\nProject  : Responsive personal portfolio`,
  contact: () => `Email    : pradeepnath.becomp81@fwu.edu.np\nGitHub   : https://github.com/PradeepNath1\nLinkedIn : https://www.linkedin.com/in/pradeep-nath-437375316/\nORCID    : https://orcid.org/0009-0007-9806-9506`,
  github: () => {
    window.open("https://github.com/PradeepNath1", "_blank", "noopener,noreferrer");
    return "Opening Pradeep's GitHub profile.";
  },
  cv: () => {
    downloadCV();
    return "Downloading Pradeep Nath's CV.";
  },
  date: () => new Date().toLocaleString(),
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
  const command = terminalInput.value.trim();
  if (!command) return;
  commandHistory.push(command);
  historyIndex = commandHistory.length;
  historyDraft = "";
  runCommand(command);
  terminalInput.value = "";
});
terminalInput.addEventListener("keydown", event => {
  if (event.key === "ArrowUp") {
    if (!commandHistory.length) return;
    event.preventDefault();
    if (historyIndex === commandHistory.length) historyDraft = terminalInput.value;
    historyIndex = Math.max(0, historyIndex - 1);
    terminalInput.value = commandHistory[historyIndex];
  } else if (event.key === "ArrowDown" && historyIndex < commandHistory.length) {
    event.preventDefault();
    historyIndex++;
    terminalInput.value = historyIndex === commandHistory.length
      ? historyDraft
      : commandHistory[historyIndex];
  }
});
$("#clearTerminal").addEventListener("click", () => terminalOutput.replaceChildren());
document.querySelectorAll("[data-command]").forEach(button => {
  button.addEventListener("click", () => {
    runCommand(button.dataset.command);
    terminalInput.focus();
  });
});

$("#downloadCv").addEventListener("click", downloadCV);

function downloadCV() {
  const commands = [];
  const text = (value, x, y, size, color, bold = false) => {
    const escaped = value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
    commands.push(`${color} rg BT /${bold ? "F2" : "F1"} ${size} Tf ${x} ${y} Td (${escaped}) Tj ET`);
  };
  const wrap = (value, limit = 94) => {
    const words = value.split(/\s+/);
    const lines = [];
    let line = "";
    words.forEach(word => {
      const next = line ? `${line} ${word}` : word;
      if (next.length > limit && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    });
    if (line) lines.push(line);
    return lines;
  };

  commands.push("0.04 0.09 0.06 rg 0 754 595 88 re f");
  text("Pradeep Nath", 44, 804, 27, "1 1 1", true);
  text("COMPUTER ENGINEERING STUDENT  |  SOFTWARE DEVELOPMENT", 46, 782, 10, "0.78 0.94 0.82", true);
  text("Nepal  |  pradeepnath.becomp81@fwu.edu.np", 46, 763, 9, "1 1 1");
  text("github.com/PradeepNath1  |  linkedin.com/in/pradeep-nath-437375316", 46, 748, 8, "0.9 0.96 0.91");
  text("orcid.org/0009-0007-9806-9506", 46, 734, 8, "0.9 0.96 0.91");

  let y = 708;
  const section = (heading, lines) => {
    text(heading.toUpperCase(), 44, y, 10, "0.15 0.44 0.26", true);
    commands.push(`0.82 0.88 0.83 RG 44 ${y - 5} m 551 ${y - 5} l S`);
    y -= 21;
    lines.forEach(line => {
      wrap(line).forEach(wrappedLine => {
        text(wrappedLine, 44, y, 9, "0.15 0.19 0.16");
        y -= 13;
      });
    });
    y -= 7;
  };

  section("Profile", [
    "Computer Engineering student interested in full-stack development, databases, Linux, open-source collaboration and geospatial technology. Focused on building practical, clearly documented software."
  ]);
  section("Education", [
    "Computer Engineering - in progress"
  ]);
  section("Technical skills", [
    "Programming: C, C++, Java, Python, JavaScript",
    "Web: HTML, CSS, responsive interfaces",
    "Data: MySQL, SQL, data modelling",
    "Tools: Linux, Ubuntu, Git, GitHub, VS Code"
  ]);
  section("Selected projects", [
    "Laboratory Information Management System | Express, SQLite, JavaScript",
    "Laboratory management application with an Express API and SQLite-backed patient, notice, staff and activity records.",
    "Developer Portfolio | HTML, CSS, JavaScript, Three.js",
    "Responsive personal site presenting engineering interests, projects and learning.",
    "GitHub: github.com/PradeepNath1/LIMS"
  ]);
  section("Areas of interest", [
    "Linux and system administration; open-source collaboration; defensive security; web application security; geospatial technology."
  ]);

  const stream = commands.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach(offset => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  const file = new Blob([pdf], { type: "application/pdf" });
  const url = URL.createObjectURL(file);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "Pradeep-Nath-CV.pdf";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  $("#downloadStatus").textContent = "Your CV is downloading.";
}

// Load live GitHub profile metrics and recent public repositories.
async function loadRepositories() {
  const status = $("#repoStatus");
  const list = $("#repoList");
  const stats = {
    repos: $("#githubRepos"),
    stars: $("#githubStars"),
    followers: $("#githubFollowers")
  };
  try {
    const headers = { "Accept": "application/vnd.github+json" };
    const [profileResponse, repositoriesResponse] = await Promise.all([
      fetch("https://api.github.com/users/PradeepNath1", { headers }),
      fetch("https://api.github.com/users/PradeepNath1/repos?sort=updated&per_page=6", { headers })
    ]);
    if (!profileResponse.ok) throw new Error(`GitHub profile API returned ${profileResponse.status}`);
    if (!repositoriesResponse.ok) throw new Error(`GitHub repository API returned ${repositoriesResponse.status}`);
    const [profile, repos] = await Promise.all([profileResponse.json(), repositoriesResponse.json()]);
    const visibleRepos = repos.filter(repo => !repo.fork).slice(0, 4);
    stats.repos.textContent = profile.public_repos.toLocaleString();
    stats.stars.textContent = repos.reduce((total, repo) => total + repo.stargazers_count, 0).toLocaleString();
    stats.followers.textContent = profile.followers.toLocaleString();
    status.textContent = `Live public profile metrics · updated ${new Date().toLocaleTimeString()}.`;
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
    console.info("GitHub profile feed unavailable:", error.message);
    list.innerHTML = '<span class="repo-loading">Open <a class="text-link" href="https://github.com/PradeepNath1?tab=repositories" target="_blank" rel="noreferrer">GitHub repositories ↗</a> to view current projects.</span>';
  }
}
loadRepositories();
