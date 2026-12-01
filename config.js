export const brand = {
  name: 'MAISON', descriptor: 'LUXURY HOSPITALITY', developer: 'https://yourdesigngpt.es/',
  mode: 'demo', palette: { dark: '#152825', paper: '#f5f0e7', gold: '#c5a576' },
  hero: { poster: 'poster', desktop: '/luxuryHospitalityDemo/media/hero.mp4', mobile: '/luxuryHospitalityDemo/media/hero-mobile.mp4' }
};
export const destinations = [
  ['Ibiza',38.91,1.43], ['Mallorca',39.57,2.65], ['Formentera',38.70,1.45],
  ['Marbella',36.51,-4.88], ['Menorca',39.89,4.26], ['Costa Brava',41.86,3.14]
];
export const types = [['Lancha','Day boat'],['Velero','Sailing yacht'],['Catamarán','Catamaran'],['Yate','Motor yacht'],['Superyate','Superyacht']];
const villaNames=['Casa Salvia','Villa Azahar','Finca Níspero','Casa Lumbre','Villa Olivar','Casa Balandra','Villa Arcilla','Finca Lentisco','Casa Duna','Villa Nácar','Finca Almanara','Villa Cendra'];
const yachtNames=['Alisio','Vela Serena','Marea Clara','Aurelia','Sol de Nácar','Brisa Alta','Mar de Seda','Nerina','Cala Nova','Oriana','Sirocco','Luna de Sal'];
const villas=villaNames.map((name,i)=>({id:'villa-'+(i+1),kind:'villas',name,zone:destinations[i%6][0],guests:4+i,rooms:2+Math.floor(i/2),baths:2+Math.floor(i/3),size:170+i*43,pool:i%4!==3,feature:i%2?'garden':'view',price:690+i*165,photo:['villa','pool','interior'][i%3],gallery:['villa','interior','pool'],open:i%4+1,active:true}));
const yachts=yachtNames.map((name,i)=>({id:'yacht-'+(i+1),kind:'yates',name,zone:destinations[i%6][0],guests:4+i,rooms:1+Math.floor(i/2),crew:1+Math.floor(i/3),size:9+i*4,type:Math.min(Math.floor(i/2),4),price:520+i*295,photo:'yacht',gallery:['yacht','sea','coast'],open:i%4+1,active:true}));
export const catalog=[...villas,...yachts];
