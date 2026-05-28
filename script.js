// ─── Theme ────────────────────────────────────────────────────────────────────
const themeBtn = document.getElementById('themeToggle');
let theme = localStorage.getItem('theme') || 'dark';

document.documentElement.setAttribute('data-theme', theme);

function setThemeIcon() {
	themeBtn.innerHTML = theme === 'dark'
		? '<i class="fas fa-sun"></i>'
		: '<i class="fas fa-moon"></i>';
}
setThemeIcon();

themeBtn.addEventListener('click', () => {
	theme = theme === 'dark' ? 'light' : 'dark';
	document.documentElement.setAttribute('data-theme', theme);
	localStorage.setItem('theme', theme);
	setThemeIcon();
});

// ─── Mobile menu ──────────────────────────────────────────────────────────────
const hamburger = document.getElementById('menuToggle');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
	const open = navLinks.classList.toggle('open');
	hamburger.classList.toggle('open', open);
	hamburger.setAttribute('aria-expanded', open);
});

document.querySelectorAll('.nav-links a').forEach(link => {
	link.addEventListener('click', () => {
		navLinks.classList.remove('open');
		hamburger.classList.remove('open');
		hamburger.setAttribute('aria-expanded', 'false');
	});
});

// ─── Smooth scroll ────────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
	anchor.addEventListener('click', function (e) {
		const target = document.querySelector(this.getAttribute('href'));
		if (!target) return;
		e.preventDefault();
		const offset = document.querySelector('nav').offsetHeight;
		window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
	});
});

// ─── Scroll: progress bar + back-to-top + active nav ─────────────────────────
const scrollBar  = document.querySelector('.scroll-progress');
const backToTop  = document.querySelector('.back-to-top');

function onScroll() {
	const scrollY   = window.scrollY;
	const docH      = document.documentElement.scrollHeight - window.innerHeight;
	scrollBar.style.width = docH > 0 ? (scrollY / docH) * 100 + '%' : '0%';
	backToTop.classList.toggle('visible', scrollY > 500);
	updateActiveNav(scrollY);
}

function updateActiveNav(scrollY) {
	const atBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 5;
	let current = '';

	if (atBottom) {
		const sections = document.querySelectorAll('section[id]');
		current = sections[sections.length - 1].id;
	} else {
		document.querySelectorAll('section[id]').forEach(s => {
			if (scrollY >= s.offsetTop - 110) current = s.id;
		});
	}

	document.querySelectorAll('.nav-links a').forEach(a => {
		a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
	});
}

window.addEventListener('scroll', onScroll, { passive: true });

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ─── Scroll reveal ────────────────────────────────────────────────────────────
const revealObs = new IntersectionObserver((entries) => {
	entries.forEach(e => {
		if (e.isIntersecting) {
			e.target.classList.add('in-view');
			revealObs.unobserve(e.target);
		}
	});
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ─── Project panel ────────────────────────────────────────────────────────────
const panel      = document.getElementById('projectPanel');
const panelTitle = document.getElementById('panelTitle');
const panelDesc  = document.getElementById('panelDescription');
const panelExtra = document.getElementById('panelExtra');
const closeBtn   = document.getElementById('closePanel');
const grid       = document.getElementById('projectsGrid');

const PANEL_DATA = {
	vincritiq: {
		title: 'VinCritiq — AI Vehicle Deal Analysis',
		desc: 'A full-stack React SPA integrating the Claude API with real-time streaming for AI-driven vehicle deal assessments, structured REPORT JSON parsing, Firebase Auth & Firestore, Cloudflare R2 storage, and an interactive Three.js 3D vehicle viewer.',
		extra: `
			<span class="card-label">Repository</span>
			<a href="https://github.com/yalsabah/vincritiq" target="_blank" rel="noopener" class="link-card">
				<div class="github-card-header">
					<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
					<span class="repo-name">yalsabah/vincritiq</span>
					<span class="repo-cta">View on GitHub →</span>
				</div>
			</a>
			<span class="card-label" style="margin-top:10px;">Key Features</span>
			<div class="media-card" style="padding:.9rem 1rem;">
				<ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:.45rem;">
					<li style="font-size:.82rem;color:var(--muted);display:flex;gap:.5rem;line-height:1.5;"><span style="color:var(--accent);flex-shrink:0;">▸</span>Claude API streaming with structured &lt;REPORT&gt; JSON parsing</li>
					<li style="font-size:.82rem;color:var(--muted);display:flex;gap:.5rem;line-height:1.5;"><span style="color:var(--accent);flex-shrink:0;">▸</span>Firebase Auth &amp; Firestore for user management and persistent sessions</li>
					<li style="font-size:.82rem;color:var(--muted);display:flex;gap:.5rem;line-height:1.5;"><span style="color:var(--accent);flex-shrink:0;">▸</span>Cloudflare R2 for scalable vehicle image and asset storage</li>
					<li style="font-size:.82rem;color:var(--muted);display:flex;gap:.5rem;line-height:1.5;"><span style="color:var(--accent);flex-shrink:0;">▸</span>Interactive Three.js 3D viewer via procedural mesh generation</li>
				</ul>
			</div>
		`
	},
	eshu: {
		title: 'Eshu / Ender',
		desc: 'A Flask-based unified control interface integrating Metasploit and Sliver post-exploitation frameworks. Features REST APIs for 10+ interactive commands, Docker containerization, and a 40% reduction in workflow overhead.',
		extra: `
			<span class="card-label">Repository</span>
			<a href="https://github.com/ender-js/Ender" target="_blank" rel="noopener" class="link-card">
				<div class="github-card-header">
					<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
					<span class="repo-name">ender-js/Ender</span>
					<span class="repo-cta">View on GitHub →</span>
				</div>
			</a>
			<span class="card-label" style="margin-top:10px;">Project Overview & Demo</span>
			<div class="media-card">
				<iframe src="https://www.youtube.com/embed/vl5vy-sqajg" width="100%" height="195" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy" style="display:block;"></iframe>
				<div class="media-caption">Capstone final presentation — pitch, architecture, and live demo</div>
			</div>
			<span class="card-label">Technical Deep Dive</span>
			<div class="media-card">
				<iframe src="https://www.youtube.com/embed/Tm72SPsEGk0" width="100%" height="195" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy" style="display:block;"></iframe>
				<div class="media-caption">In-depth walkthrough of the Eshu/Ender architecture and C2 integration</div>
			</div>
			<span class="card-label">RPC & Metasploit Integration</span>
			<div class="media-card">
				<iframe src="https://www.youtube.com/embed/v23kk6d4wy4" width="100%" height="195" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy" style="display:block;"></iframe>
				<div class="media-caption">Individual deep dive — automating Metasploit exploits via RPC & Python</div>
			</div>
		`
	},
	robotics: {
		title: 'Robotics & Autonomous Systems',
		desc: 'Autonomous robotic systems built with the Dobot Magician Lite — maze solving via OpenCV & ChArUco calibration, agentic AI with the Claude API, vision-guided Tic-Tac-Toe with Minimax, and a pick-and-place pipeline.',
		extra: `
			<span class="card-label">Tic-Tac-Toe via Computer Vision</span>
			<a href="https://www.linkedin.com/posts/yalsabah_robotics-artificialintelligence-automation-activity-7385157165881151488-iPOw" target="_blank" rel="noopener" class="link-card">
				<div class="link-card-header" style="background:linear-gradient(135deg,#0a66c2,#004182);">
					<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
					<span style="color:white;font-weight:600;font-size:.775rem;flex:1;">Playing Tic-Tac-Toe with Dobot Magician</span>
				</div>
				<div class="link-card-footer">
					<span class="caption">Vision-guided Tic-Tac-Toe with Minimax &amp; OpenCV</span>
					<span class="cta">Open →</span>
				</div>
			</a>
			<span class="card-label">Agentic AI Maze Solving</span>
			<a href="https://www.linkedin.com/posts/yalsabah_robotics-schoolofmanufacturingsystemsandnetworks-activity-7392682818641850368-7Fwr" target="_blank" rel="noopener" class="link-card">
				<div class="link-card-header" style="background:linear-gradient(135deg,#0a66c2,#004182);">
					<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
					<span style="color:white;font-weight:600;font-size:.775rem;flex:1;">Solving a Maze Using Agentic AI</span>
				</div>
				<div class="link-card-footer">
					<span class="caption">Dobot Magician Lite with Claude API &amp; computer vision</span>
					<span class="cta">Open →</span>
				</div>
			</a>
			<span class="card-label">LLM/VLM-Guided Pick-and-Place</span>
			<div class="media-card">
				<iframe src="https://www.youtube.com/embed/WHG77sXhat8" width="100%" height="240" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy" style="display:block;"></iframe>
				<div class="media-caption">Autonomous LLM/VLM-Guided Pick-and-Place using Agentic AI &amp; Monocular Depth Estimation</div>
			</div>
		`
	}
};

let activeBtn = null;

function openPanel(key) {
	const data = PANEL_DATA[key];
	if (!data) return;
	panelTitle.textContent = data.title;
	panelDesc.textContent  = data.desc;
	panelExtra.innerHTML   = data.extra;
	panel.classList.add('open');
	panel.setAttribute('aria-hidden', 'false');
	if (grid) grid.classList.add('shifted');
}

function closePanel() {
	panel.classList.remove('open');
	panel.setAttribute('aria-hidden', 'true');
	if (grid) grid.classList.remove('shifted');
	if (activeBtn) { activeBtn.textContent = 'View details →'; activeBtn = null; }
}

document.querySelectorAll('.view-more-btn').forEach(btn => {
	btn.addEventListener('click', () => {
		if (activeBtn === btn) { closePanel(); return; }
		if (activeBtn) activeBtn.textContent = 'View details →';
		activeBtn = btn;
		btn.textContent = 'Close details ←';
		openPanel(btn.dataset.project);
	});
});

closeBtn?.addEventListener('click', closePanel);

document.addEventListener('keydown', e => {
	if (e.key === 'Escape' && panel.classList.contains('open')) closePanel();
});

// ─── Console ──────────────────────────────────────────────────────────────────
console.log('%cHey, welcome to my portfolio.', 'font-size:13px; font-weight:600;');
console.log('%cReach out: yalsabahh@gmail.com', 'font-size:12px; color:#888;');
