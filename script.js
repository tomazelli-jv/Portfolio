'use strict'
const projects = {
  "os": {
    "title": "Gestor OS",
    "type": "Sistema de gestão",
    "body": "Criei um sistema para acompanhar um serviço desde o primeiro contato com o cliente até o pagamento. A equipe pode organizar oportunidades por etapa, montar propostas em PDF e consultar o histórico de cada cliente.",
    "extra": "Quando o cliente paga só uma parte, o financeiro registra a entrada e mantém o saldo em aberto. Cada ordem de serviço tem uma única cobrança para evitar duplicidade.",
    "tech": [
      "C#",
      "ASP.NET Core",
      "React",
      "TypeScript",
      "PostgreSQL"
    ]
  },
  "chips": {
    "title": "TomazChips",
    "type": "Aplicativo web para poker presencial",
    "body": "Criei o TomazChips para jogar poker presencialmente sem precisar de fichas físicas. Pelo celular, o organizador cadastra os jogadores, distribui as fichas e registra as apostas de cada rodada.",
    "extra": "Durante a partida, a mesa digital mostra os saldos e os potes. No fim, o grupo pode consultar o histórico das mãos e o ranking final.",
    "tech": ["JavaScript", "Node.js", "Express", "MySQL"],
    "repository": "TomazChips-v2"
  },
  "brick": {
    "title": "BRICK!score",
    "type": "Aplicativo web",
    "body": "Desenvolvi o BRICK!score para quem organiza partidas de basquete e quer acompanhar o desempenho da turma ao longo da temporada.",
    "extra": "Depois de registrar o placar, o grupo pode consultar as últimas partidas, comparar jogadores no ranking e abrir o histórico individual direto no celular.",
    "tech": [
      "JavaScript",
      "Node.js",
      "Express",
      "MySQL"
    ],
    "repository": "brickscore"
  },
  "qa": {
    "title": "QA Studio",
    "type": "Aplicativo desktop",
    "body": "Estou desenvolvendo o QA Studio para organizar os testes manuais e automatizados de cada projeto. A ferramenta reúne os casos de teste, permite rodar uma suíte e guarda os resultados localmente.",
    "extra": "Em um teste web, o Playwright abre a página no Chromium e confere o título e a presença de um elemento esperado. O histórico registra a duração e o resultado de cada execução.",
    "tech": [
      "C#",
      ".NET",
      "WPF",
      "Playwright",
      "SQLite"
    ]
  },
  "doing": {
    "title": "TOmaz DOing",
    "type": "Aplicativo web",
    "body": "Criei um quadro de tarefas em que a pessoa pode arrastar cada atividade para a etapa em que está. As prioridades ficam visíveis durante a organização do dia.",
    "extra": "Concluir uma tarefa também conta para o progresso individual. No painel, dá para acompanhar tanto as entregas da equipe quanto a evolução de cada pessoa.",
    "tech": [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL"
    ],
    "repository": "TOmazDOing"
  }
}
const get = id => document.getElementById(id)
const menu = get('menu')
const nav = get('nav')
const links = [...nav.querySelectorAll('a')]
const sections = links.map(a => document.querySelector(a.hash))
const expand = get('toggle')
const detail = get('detail')
const more = get('other-projects')
const repo = get('repo')
let english = false

function setMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', english ? (open ? 'Close menu' : 'Open menu') : (open ? 'Fechar menu' : 'Abrir menu'))
}
menu.addEventListener('click', () => {
  setMenu(!nav.classList.contains('open'))
  if(nav.classList.contains('open')) links[0].focus({preventScroll:true})
})
document.addEventListener('click', event => {
  if(!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('focusin', event => {
  if(!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && nav.classList.contains('open')){
    setMenu(false)
    menu.focus()
  }
})
function currentSection(){
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight-3
  const threshold = Math.min(window.innerHeight*.35,225)
  let index = 0
  sections.forEach((section,i) => {
    if (section.getBoundingClientRect().top <= threshold) index=i
  })
  if(bottom){
    const target=links.findIndex(link=>link.hash===location.hash)
    index=target>=0 && sections[target].getBoundingClientRect().top>=70 ? target : sections.length-1
  }
  links.forEach((a,i) => {
    if (i === index) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll',currentSection,{passive:true})
window.addEventListener('resize',currentSection)
window.addEventListener('hashchange',currentSection)
currentSection()

const mobileProjects=window.matchMedia('(max-width:735px)')
const track=get('project-track')
const cards=[...track.querySelectorAll('.card')]
const statusBar=document.querySelector('.slide-status')
const previous=get('previous')
const next=get('next')
let activeSlide=-1
statusBar.style.setProperty('--total',cards.length)

function slideOffset(index){
  return cards[index].offsetLeft-cards[0].offsetLeft
}
function syncSlide(){
  if(!mobileProjects.matches) return
  const index=Math.round(track.scrollLeft/slideOffset(1))
  if(index===activeSlide || !cards[index]) return
  activeSlide=index
  previous.disabled=index===0
  next.disabled=index===cards.length-1
  statusBar.style.setProperty('--slide',index)
  get('slide-count').textContent=String(index+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0')
}
function moveSlide(step){
  const index=activeSlide+step
  if(cards[index]) track.scrollTo({left:slideOffset(index)})
}
previous.addEventListener('click',()=>moveSlide(-1))
next.addEventListener('click',()=>moveSlide(1))
track.addEventListener('scroll',syncSlide,{passive:true})
function updateProjectLayout(){
  more.hidden=!mobileProjects.matches && expand.getAttribute('aria-expanded')!=='true'
  updateProjectHeading()
  syncSlide()
}
mobileProjects.addEventListener('change',updateProjectLayout)
updateProjectLayout()

function updateProjectHeading(){
  if(mobileProjects.matches){
    get('work').firstChild.nodeValue=english?'Projects':'Projetos'
    return
  }
  expand.querySelector('span').textContent=english ? (more.hidden?'View all':'Show less') : (more.hidden?'Ver todos':'Ver menos')
  get('work').firstChild.nodeValue=english ? (more.hidden?'Featured projects':'All projects') : (more.hidden?'Projetos em destaque':'Todos os projetos')
}
expand.addEventListener('click',() => {
  more.hidden=!more.hidden
  expand.setAttribute('aria-expanded',String(!more.hidden))
  updateProjectHeading()
  if(!more.hidden && window.innerWidth > 735) {
    more.scrollIntoView({block:'nearest'})
    more.querySelector('button').focus({preventScroll:true})
  }
  currentSection()
})

function openCase(id){
  const item=english ? {...projects[id],...englishProjects[id]} : projects[id]
  const preview=document.querySelector('.card .cover.'+id).cloneNode(true)
  get('case-cover').replaceChildren(preview)
  get('case-type').textContent=item.type
  get('case-title').textContent=item.title
  get('case-text').textContent=item.body
  get('case-example').textContent=item.extra
  get('case-tech').replaceChildren(...item.tech.map(technology=>{
    const li=document.createElement('li')
    li.textContent=technology
    return li
  }))
  repo.hidden=!item.repository
  if(item.repository) repo.href='https://github.com/tomazelli-jv/'+item.repository
  else repo.removeAttribute('href')
  const contact=detail.querySelector('.primary')
  const msg=english ? `Hi João! I saw ${item.title} on your portfolio and would love to learn more.` : 'Oi, João! Vi o projeto '+item.title+' no seu portfólio e queria saber mais.'
  contact.href='https://wa.me/5563992330987?text='+encodeURIComponent(msg)
  detail.showModal()
  detail.scrollTop=0
}
document.querySelectorAll('[data-project]').forEach(btn => {
  btn.addEventListener('click',()=>openCase(btn.dataset.project))
})
detail.querySelector('.close').addEventListener('click',()=>detail.close())
detail.addEventListener('click', e=>{if(e.target===detail) detail.close()})


const englishProjects = {
  os: {
    type:'Business management system',
    summary:'Quotes, work orders and billing in one place.',
    body:'I built a system to track service requests from the first customer inquiry to payment. The team can track sales opportunities by stage, generate PDF quotes and review each customer’s history.',
    extra:'For partial payments, the system records the amount paid and keeps the remaining balance open. Each work order has a single invoice to prevent duplicate charges.'
  },
  chips: {
    type:'Web app for in-person poker games',
    summary:'Track poker chips, bets and rounds from your phone.',
    body:'I built TomazChips so friends can play poker in person without physical chips. The host can add players, distribute chips and record bets from a phone.',
    extra:'The digital table displays player balances and pots during the game. Afterward, players can review past hands and the final standings.'
  },
  brick: {
    type:'Web app',
    summary:'Basketball scores and standings updated after every game.',
    body:'I built BRICK!score for people who organize basketball games and want to track player performance throughout the season.',
    extra:'Once a score is recorded, players can check recent games, compare rankings and review individual results on their phones.'
  },
  qa: {
    type:'Desktop app',
    summary:'Manage test cases, run tests and review results on Windows.',
    body:'I’m building QA Studio to organize manual and automated tests for each project. It brings test cases together, runs test suites and stores results locally.',
    extra:'In one web test, Playwright opens a page in Chromium, checks its title and looks for a specific element. The app logs the duration and result of each run.'
  },
  doing: {
    type:'Web app',
    summary:'Prioritize tasks and track progress.',
    body:'I built a task board where people drag tasks between stages and can see priorities as they plan their day.',
    extra:'Completing a task also updates individual progress. The dashboard shows both team results and each person’s progress.'
  }
}

// Keep the Portuguese copy in the HTML and preserve nested icons and links.
const translations = []
function translate(selector, en, attribute){
  document.querySelectorAll(selector).forEach(element=>{
    if(attribute){
      const pt=element.getAttribute(attribute)
      translations.push(()=>element.setAttribute(attribute,english?en:pt))
    }else{
      const node=[...element.childNodes].find(n=>n.nodeType===Node.TEXT_NODE && n.data.trim())
      const pt=node.data
      translations.push(()=>{node.data=english?pt.replace(pt.trim(),en):pt})
    }
  })
}
translate('title','João Victor Tomazelli | Full Stack Developer & QA Analyst')
translate('meta[name="description"]','Explore projects by João Victor Tomazelli, a full stack developer and QA analyst in Araguaína, Brazil. Websites, business software and test automation.','content')
translate('meta[property="og:description"]','Websites, software and automated testing. Explore my projects and get in touch.','content')
translate('meta[property="og:locale"]','en_US','content')
translate('.skip','Skip to content')
translate('.languages','Language','aria-label')
translate('#previous','Previous project','aria-label')
translate('#next','Next project','aria-label')
translate('.brand','Tomaz.dev, home','aria-label')
translate('#nav','Main navigation','aria-label')
translate('#nav [href="#inicio"]','Home')
translate('#nav [href="#projetos"]','Projects')
translate('#nav [href="#sobre"],#me','About me')
translate('#nav [href="#contato"]','Contact')
translate('.hero .role','Full stack developer & QA analyst')
translate('.intro','I build custom websites and software and automate tests to catch bugs before release.')
translate('.profile-details span:first-child','2 years of experience')
translate('.profile-details span:last-child','Work arrangements: Remote and on-site')
translate('.hero-actions .primary','View projects')
translate('.hero-actions .outline','View résumé')
translate('.hero-actions .outline','Open résumé in Portuguese (PDF, new tab)','aria-label')
translate('.about p:first-of-type','I’m João Victor de Lima Tomazelli, a 22-year-old full stack developer, data analyst and QA analyst. I currently live in Araguaína, Tocantins, Brazil. I work with ERP systems and use AI and software tools to support manual and automated testing.')
translate('.about p:last-of-type','My background in programming logic helps me understand how systems are structured and how data flows between their components. I also write and refine prompts and use AI to automate tasks.')
translate('.tech div:nth-child(3) dt','Databases')
translate('.tech div:nth-child(4) dt','Tools')
translate('.tech div:nth-child(5) dt','Testing')
translate('.tech div:nth-child(5) dd','Playwright and manual testing')
translate('#talk','Shall we talk')
translate('.contact p','Have a project in mind or an opening on your team? Tell me what you’re looking for.')
translate('.touch .primary','Chat on WhatsApp')
translate('#detail .close','Close project','aria-label')
translate('#case-tech','Technologies','aria-label')
translate('.case-actions .primary','Discuss this project')
translate('#repo','View code')
for(const [id,item] of Object.entries(englishProjects)){
  translate('.card .'+id+' ~ p',item.summary)
  translate('.card [data-project="'+id+'"]','View details for '+projects[id].title,'aria-label')
}
const previewLabels={
  'Visão geral':'Overview','Comercial':'Sales','Clientes':'Clients','Propostas':'Quotes',
  'Serviços':'Services','Financeiro':'Finance','Ordens de serviço':'Work orders',
  '+ Nova ordem':'+ New order','Em aberto':'Open','Em execução':'In progress',
  'Concluídas':'Completed','Desempenho comercial':'Sales performance',
  'Últimos 7 dias':'Last 7 days','Seg Ter Qua Qui Sex Sáb Dom':'Mon Tue Wed Thu Fri Sat Sun',
  'TEMPORADA 2026':'2026 SEASON','Resumo de hoje':'Today’s recap',
  '+ Registrar partida':'+ Log game','Ranking rápido':'Standings',
  'Execução de testes':'Test run','Página inicial':'Home page','Aprovado':'Passed',
  'Título da janela':'Window title','Menu de navegação':'Navigation menu',
  'Botão de cadastro':'Sign-up button','+ Tarefa':'+ Task','A fazer':'To do',
  'Revisar textos':'Review copy','Criar o menu':'Create menu','Fazendo':'In progress',
  'Definir cores':'Pick colors','Testar botões':'Test buttons','Concluído':'Done',
  'Nova marca':'New branding','Ajustar fontes':'Adjust fonts'
}
document.querySelectorAll('.cover svg text').forEach(label=>{
  const pt=label.textContent
  if(previewLabels[pt]) translations.push(()=>{label.textContent=english?previewLabels[pt]:pt})
})
const languageButtons=document.querySelectorAll('.languages button')
function setLanguage(lang){
  english=lang==='en'
  document.documentElement.lang=english?'en':'pt-BR'
  languageButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.lang===document.documentElement.lang)))
  translations.forEach(update=>update())
  setMenu(false)
  updateProjectHeading()
  currentSection()
}
languageButtons.forEach(button=>button.addEventListener('click',()=>{
  setLanguage(button.lang)
  try{localStorage.setItem('portfolio.language',button.lang)}catch{}
}))
let savedLanguage
try{savedLanguage=localStorage.getItem('portfolio.language')}catch{}
setLanguage(savedLanguage)
