const fs = require('node:fs')
const c = require('./content.cjs')
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const tags = items => '<ul class="tags">' + items.map(x => '<li>'+esc(x)+'</li>').join('') + '</ul>'
const link = (url,text,cls='') => `<a class="${cls}" href="${esc(url)}">${esc(text)}</a>`
const path = p => 'project-detail.html?id='+p.id
const category = p => '<small>'+esc([p.area,p.status].filter(Boolean).join(' · '))+'</small>'
function card(p,level=3) {
  return `<article class="work-card">
  ${category(p)}
  <h${level}>${link(path(p),p.title)}</h${level}>
  <p>${esc(p.result)}</p>
  ${tags(p.tools)}
  <div class="actions">${link(path(p),'Case study →').replace('<a ', '<a aria-label="Case study for '+esc(p.title)+'" ')}${p.repo?link(p.repo,'GitHub ↗'):''}</div>
</article>`
}
function study(p) {
  return `<template id="case-${p.id}">
  <div class="container case">
    ${link('projects.html','← All projects')}
    <h1>${esc(p.title)}</h1>
    ${category(p)}
    ${tags(p.tools)}
    <h2>Problem</h2><p>${esc(p.problem)}</p>
    <h2>${p.personal?'My contribution':'Approach'}</h2><p>${esc(p.work)}</p>
    ${p.flow?'<ol class="flow" aria-label="System architecture">'+p.flow.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>':''}
    <h2>Outcome</h2><p>${esc(p.result)}</p>
    ${p.repo?link(p.repo,'View source on GitHub ↗','btn'):''}
    ${p.image?`<img class="art" src="${esc(p.image)}" loading="lazy" alt="">`:''}
  </div></template>`
}
function render(file,body) {
  const html = fs.readFileSync(file,'utf8')
  if (!html.includes('<main')) throw Error(file)
  fs.writeFileSync(file,html.replace(/<main[^>]*>[\s\S]*?<\/main>/,()=>'<main id="main">'+body+'</main>'))
}
render('projects.html',`<section class="container section"><h1>Featured projects</h1>
<div class="work-grid">${c.projects.map(p=>card(p,2)).join('\n')}</div></section>`)
render('project-detail.html',`<section class="section" id="projectDetailSection"><div class="container">
<h1>Project unavailable</h1><a href="projects.html">Browse all projects</a></div></section>
${c.projects.map(study).join('\n')}`)

function section(id,title,body) {
  return body ? `<section class="section" data-section id="${id}"><div class="container"><h2 class="section__title">${esc(title)}</h2>${body}</div></section>` : ''
}
const timeline = c.jobs.map(j=>`<article class="job"><small>${esc(j.dates)}</small>
<h3>${esc(j.role)} · ${esc(j.company)}</h3><p>${esc(j.summary)}</p>
${j.tools.length ? tags(j.tools):''}
<details><summary>Role details</summary><p>${esc(j.details)}</p></details></article>`).join('\n')

const actions = Object.entries(c.links).map(([name,url])=>link(url,name,'btn')).join('')
const [first,...last] = c.name.split(' ')
const hero = `<section id="home" class="section hero" data-section>
<div class="container hero__inner">
<h1 class="hero__name">${esc(first)} <span class="accent accent--blue">${esc(last.join(' '))}</span></h1>
<p class="role">${c.role.split(' · ').map(x=>'<span>'+esc(x)+'</span>').join(' ')}</p>
<p class="hero__tagline">${esc(c.pitch)}</p>
${tags(c.core)}
<div class="hero__cta">${actions}</div></div></section>`
const stats = c.impact.map(([value,label])=>`<div><strong>${esc(value)}</strong>${esc(label)}</div>`).join('')
const skills = Object.entries(c.skills).map(([name,items])=>`<article><h3>${esc(name)}</h3>${tags(items)}</article>`).join('')
const education = c.education.map(([degree,school])=>`<article><h3>${esc(degree)}</h3><p>${esc(school)}</p></article>`).join('')
render('index.html',[
 hero,
 `<section class="container stats" id="impact" data-section aria-label="Impact">${stats}</section>`,
 section('projects','Featured projects',`<div class="work-grid">${c.projects.slice(0,3).map(p=>card(p)).join('\n')}</div>${link('projects.html','All projects →','btn')}`),
 section('experience','Experience',timeline),
 section('techstack','Technical skills',skills),
 section('education','Education',education),
 section('awards','Achievements',c.achievement && '<p>'+esc(c.achievement)+'</p>'),
 section('notes','Engineering notes',c.note && '<article><h3>How I handled late trades in PySpark</h3><p>'+esc(c.note)+'</p></article>'),
 section('contact','Contact','<p>'+esc(c.contact)+'</p><div class="actions">'+actions+'</div>')
].join('\n'))
const root='https://aakashkto.github.io/'
const routes=['','projects.html',...c.projects.map(path)]
fs.writeFileSync('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(r=>'<url><loc>'+root+r+'</loc></url>').join('\n')+'</urlset>\n')
fs.writeFileSync('robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'sitemap.xml\n')
for (const file of ['index.html','projects.html','project-detail.html']) {
  const home=file==='index.html'
  const title=esc(c.name+' | '+(home?c.role:'Engineering projects'))
  const url=root+(home?'':file)
  const description=esc(home?c.pitch:c.projects.slice(0,3).map(p=>p.title).join(' · '))
  const meta=`<title>${title}</title>
  <meta name="description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${root}assets/img/4.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${root}assets/img/4.webp">
  ${file==='project-detail.html'?'':'<link rel="canonical" href="'+url+'">'}
  ${home?'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'Person',name:c.name,url:root,sameAs:[c.links.GitHub,c.links.LinkedIn],knowsAbout:c.core}).replaceAll('<','\\u003c')+'</script>':''}
  <!-- end metadata -->`
  const html=fs.readFileSync(file,'utf8').replace(/<title>[\s\S]*?(?:<!-- end metadata -->|<\/title>(?!\s*<meta name="description"))/,()=>meta)
    .replace(/href="[^"]*"(?=[^>]*target="_blank"[^>]*>\s*Resume PDF)/g,()=> 'href="'+esc(c.links.Resume)+'"')
    .replace(/(<span id="year"><\/span> )[^<]*/,()=>'<span id="year"></span> '+esc(c.name))
  const shortcuts = [link('index.html','Home'),link('projects.html','Projects'),link('index.html#experience','Experience'),link('index.html#notes','Engineering notes'),link(c.links.Resume,'Resume'),link(c.links.Email,'Email')].join('')
  fs.writeFileSync(file,html.replace(/<dialog[\s\S]*?<\/dialog>/,()=>'<dialog id="commands" aria-label="Navigation shortcuts"><button class="utility">Close</button>'+shortcuts+'</dialog>').replace(/[ \t]+$/gm,''))
}
console.log('Rendered',routes.length,'routes')
