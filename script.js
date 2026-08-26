const background = document.getElementById('pageBackground');
const links = document.querySelectorAll('.navigation a, .btn[href^="#"]');
const cards = document.querySelectorAll('.project-card');
const modalOverlay = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalTech = document.getElementById('modalTech');
const modalProblems = document.getElementById('modalProblems');
const modalTag = document.getElementById('modalTag');
const modalRepository = document.getElementById('modalRepository');

const projectData = {
  'gestor-agro': {
    tag: 'Gestor Agro',
    title: 'Gestor Agro',
    description: 'O Gestor Agro centraliza todas as operações da propriedade em uma única plataforma, integrando pecuária, plantio por áreas, estoque e fluxo financeiro. Ele substitui controles manuais por dashboards estratégicos e mapas interativos, permitindo acompanhamento em tempo real, redução de erros operacionais e ganho de eficiência.',
    tech: 'JavaScript, NodeJs, PostgreSQL e Electron',
    repository: 'https://github.com/tomazelli-jv/GestorAgro',
    problems: [
      'Controle financeiro completo para organização de bens e serviços',
      'Controle confiável de estoques para evitar perdas e otimizar recursos',
      'APIs integradas para dados climáticos e mapas com dados modificaveis, permitindo o cliente ter controle visual de seus domínios'
    ]
  },
  'todo-system': {
    tag: 'TOmaz DOing',
    title: 'TOmaz DOing',
    description: 'Plataforma de tarefas gamificada que transforma produtividade em progresso visível e organizado.',
    tech: 'Vite, Express, React, Node.js, PostgreSQL, API Drag and Drop, API REST, JWT ',
    repository: 'https://github.com/tomazelli-jv/TOmazDOing',
    problems: [
      'Sistema de progresso que motiva jornadas de trabalho',
      'Organização clara de tarefas com prioridades e status',
      'Dashboard que conecta foco individual à entrega de resultados'
    ]
  },
  'tomaz-chips': {
    tag: 'TomazChips',
    title: 'TomazChips',
    description: 'Aplicativo web mobile-first que substitui fichas físicas em partidas de poker e oferece ao organizador controle completo da mesa.',
    tech: 'JavaScript, Node.js, Express, MySQL e Three.js',
    repository: 'https://github.com/tomazelli-jv/TomazChips-v2',
    problems: [
      'Controle de jogadores, mãos, apostas, potes, dealer e blinds',
      'Histórico de transações e encerramento com ranking',
      'Consistência contábil para impedir criação ou perda acidental de fichas'
    ]
  },
  'golaco': {
    tag: 'GOLAÇO!score',
    title: 'GOLAÇO!score',
    description: 'Sistema completo para organizar partidas de futebol, futsal e society, acompanhar desempenho e criar competições mais equilibradas.',
    tech: 'JavaScript, Node.js, Express, MySQL e PWA',
    repository: 'https://github.com/tomazelli-jv/Golaco',
    problems: [
      'Montagem automática de times usando o histórico dos jogadores',
      'Registro de gols, assistências, cartões, MVP e ranking',
      'Temporadas, perfis individuais, backup e restauração'
    ]
  },
  'brickscore': {
    tag: 'BrickScore',
    title: 'BrickScore',
    description: 'Plataforma web fullstack para registro, persistência e acompanhamento de pontuações.',
    tech: 'JavaScript, Node.js, Express e MySQL',
    repository: 'https://github.com/tomazelli-jv/brickscore',
    problems: [
      'API centralizada para gerenciar os dados da aplicação',
      'Persistência de pontuações em banco relacional',
      'Arquitetura pronta para execução como serviço web'
    ]
  }
};

const setBackgroundPosition = (x, y) => {
  background.style.setProperty('--mouse-x', `${x}%`);
  background.style.setProperty('--mouse-y', `${y}%`);
};

const isTouchDevice = () => {
  return ('ontouchstart' in window) || window.matchMedia('(hover: none)').matches;
};

let autoBackground = false;
let animationFrame = null;
let userInteracting = false;
let resumeTimeout = null;
let activeCard = null;

const startAutoBackground = () => {
  let startTime = null;

  const animate = time => {
    if (startTime === null) startTime = time;
    const elapsed = (time - startTime) / 1000;
    const x = 50 + Math.sin(elapsed * 0.5) * 25;
    const y = 50 + Math.cos(elapsed * 0.6) * 20;
    setBackgroundPosition(x, y);
    animationFrame = requestAnimationFrame(animate);
  };

  if (!animationFrame) {
    animationFrame = requestAnimationFrame(animate);
  }
};

const stopAutoBackground = () => {
  if (animationFrame) {
    cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }
  if (resumeTimeout) {
    clearTimeout(resumeTimeout);
    resumeTimeout = null;
  }
};

const scheduleAutoBackground = () => {
  if (!isTouchDevice()) return;
  if (resumeTimeout) clearTimeout(resumeTimeout);
  resumeTimeout = setTimeout(() => {
    if (!userInteracting) {
      autoBackground = true;
      startAutoBackground();
    }
  }, 1200);
};

if (isTouchDevice()) {
  autoBackground = true;
  startAutoBackground();
}

const handlePointerMove = event => {
  const x = (event.clientX / window.innerWidth) * 100;
  const y = (event.clientY / window.innerHeight) * 100;
  setBackgroundPosition(x, y);
  if (autoBackground) {
    stopAutoBackground();
    autoBackground = false;
  }
};

window.addEventListener('pointermove', event => {
  if (event.pointerType === 'mouse' || event.pointerType === 'touch' || event.pointerType === 'pen') {
    handlePointerMove(event);
  }
});

window.addEventListener('pointerdown', () => {
  userInteracting = true;
  if (autoBackground) {
    stopAutoBackground();
    autoBackground = false;
  }
});

window.addEventListener('pointerup', () => {
  userInteracting = false;
  scheduleAutoBackground();
});

links.forEach(link => {
  link.addEventListener('click', event => {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      event.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

const openModal = key => {
  const data = projectData[key];
  if (!data) return;
  if (activeCard) {
    activeCard.setAttribute('aria-expanded', 'false');
  }
  activeCard = document.querySelector(`[data-project="${key}"]`);
  if (activeCard) {
    activeCard.setAttribute('aria-expanded', 'true');
  }
  modalTag.textContent = data.tag;
  modalTitle.textContent = data.title;
  modalDescription.textContent = data.description;
  modalTech.textContent = data.tech;
  modalRepository.href = data.repository;
  modalProblems.innerHTML = data.problems.map(item => `<li>${item}</li>`).join('');
  modalOverlay.classList.add('open');
  modalOverlay.setAttribute('aria-hidden', 'false');
};

const closeModal = () => {
  if (activeCard) {
    activeCard.setAttribute('aria-expanded', 'false');
    activeCard = null;
  }
  modalOverlay.classList.remove('open');
  modalOverlay.setAttribute('aria-hidden', 'true');
};

cards.forEach(card => {
  card.addEventListener('click', () => {
    openModal(card.dataset.project);
  });
  card.addEventListener('keypress', event => {
    if (event.key === 'Enter') openModal(card.dataset.project);
  });
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', event => {
  if (event.target === modalOverlay) closeModal();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modalOverlay.classList.contains('open')) {
    closeModal();
  }
});

const observerOptions = {
  threshold: 0.15
};

const revealElements = document.querySelectorAll('.hero-content, .section-text, .about-card, .section-header, .project-card, .contact-card');

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach(element => {
  element.classList.add('fade-in');
  revealObserver.observe(element);
});
