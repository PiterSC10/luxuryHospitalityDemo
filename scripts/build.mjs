import {cp,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
import {brand,catalog} from '../config.js';

const root='dist';
const routes={
  villas:'Villas',yates:'Yates',jets:'Jets privados',eventos:'Eventos',concierge:'Concierge',
  experiencias:'Experiencias',destinos:'Destinos',nosotros:'Sobre MAISON',contacto:'Contacto',
  faq:'Preguntas frecuentes',favoritos:'Favoritos',admin:'Administración demo',
  privacidad:'Privacidad demo',legal:'Aviso legal demo',cookies:'Cookies demo',
};
await rm(root,{recursive:true,force:true});
await mkdir(root,{recursive:true});
for(const file of ['app.js','style.css','config.js','services.js','mark.svg','media','_headers','robots.txt']){
  await cp(file,`${root}/${file}`,{recursive:true});
}
const html=await readFile('index.html','utf-8');
const escape=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function page(label){
  const suffix=`${brand.name} — ${brand.descriptor}`;
  const title=escape(label?`${label} · ${suffix}`:suffix);
  const schema=JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:brand.name,inLanguage:['es','en']}).replaceAll('<','\\u003c');
  return html.replace(/<title>.*?<\/title>/,`<title>${title}</title><script type="application/ld+json">${schema}</script>`)
    .replace('content="MAISON — Luxury Hospitality"',`content="${title}"`)
    .replace('<h1>MAISON</h1>',`<h1>${escape(label??brand.name)}</h1>`);
}
await writeFile(`${root}/index.html`,page());
for(const [route,label] of [...Object.entries(routes),...catalog.map(item=>[`${item.kind}/${item.id}`,item.name])]){
  await mkdir(`${root}/${route}`,{recursive:true});
  await writeFile(`${root}/${route}/index.html`,page(label));
}
await writeFile(`${root}/404.html`,page('Página no disponible'));
console.log(`${Object.keys(routes).length+catalog.length+2} rutas/archivos HTML generados.`);
