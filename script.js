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
  "mirante": {
    "title": "Mirante",
    "type": "Site para restaurante",
    "body": "Desenvolvi um site para a Mirante Espetaria e Pizzaria que reúne fotos do ambiente, opções de gastronomia e uma galeria de drinks.",
    "extra": "Quem chega pelo Instagram pode conferir os ingredientes do Rithely Sunset, conhecer a casa e abrir a rota no mapa sem precisar procurar o endereço em outra página.",
    "tech": [
      "React",
      "TypeScript",
      "Vite",
      "GSAP"
    ]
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
  "agro": {
    "title": "Gestor Agro",
    "type": "Sistema de gestão",
    "body": "Reuni pecuária, plantio, estoque e fluxo de caixa em um painel para acompanhar a rotina de uma propriedade rural.",
    "extra": "O produtor pode localizar as áreas de plantio no mapa, acompanhar os insumos e identificar quando é hora de repor o estoque. Cada usuário acessa as funções permitidas pelo seu perfil.",
    "tech": [
      "JavaScript",
      "Node.js",
      "PostgreSQL",
      "Electron"
    ],
    "repository": "GestorAgro"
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

function setMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu')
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
  if(bottom && !(location.hash==='#sobre' && sections[2].getBoundingClientRect().top >= 70)) index=sections.length-1
  links.forEach((a,i) => {
    if (i === index) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll',currentSection,{passive:true})
window.addEventListener('resize',currentSection)
window.addEventListener('hashchange',currentSection)
currentSection()

expand.addEventListener('click',() => {
  more.hidden=!more.hidden
  expand.setAttribute('aria-expanded',String(!more.hidden))
  expand.querySelector('span').textContent=more.hidden?'Ver todos':'Ver menos'
  get('work').firstChild.nodeValue=more.hidden?'Projetos em destaque':'Todos os projetos'
  if(!more.hidden && window.innerWidth > 735) {
    more.scrollIntoView({block:'nearest'})
    more.querySelector('button').focus({preventScroll:true})
  }
  currentSection()
})

function openCase(id){
  const item=projects[id]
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
  const msg='Oi, João! Vi o projeto '+item.title+' no seu portfólio e queria saber mais.'
  contact.href='https://wa.me/5563992330987?text='+encodeURIComponent(msg)
  detail.showModal()
  detail.scrollTop=0
}
document.querySelectorAll('[data-project]').forEach(btn => {
  btn.addEventListener('click',()=>openCase(btn.dataset.project))
})
detail.querySelector('.close').addEventListener('click',()=>detail.close())
detail.addEventListener('click', e=>{if(e.target===detail) detail.close()})

