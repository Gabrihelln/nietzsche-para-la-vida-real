{
const capas=[
  ['dentro-1','Trabajo · La escena'],['dentro-2','Trabajo · La idea'],
  ['dentro-3','Relaciones · En tu día a día'],['dentro-4','Sufrimiento · Amor fati'],
  ['dentro-5','Sentido · El eterno retorno'],['dentro-6','Sentido · En tu día a día'],
  ['dentro-7','Trabajo · Desafío de 7 días']];
const ico={
  lessons:'<path d="M4 5h7a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-7a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h7z"/>',
  history:'<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10l10-6 10 6z"/>',
  map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',
  ex:'<path d="M9 4h6v3H9zM7 5H5v16h14V5h-2M8 12l2 2 4-4M8 17h8"/>',
  cal:'<path d="M4 6h16v15H4zM4 10h16M8 3v5M16 3v5M10 14h4l-3 5"/>',
  day:'<path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/><circle cx="12" cy="12" r="4"/>'};
const feat=[
  ['lessons','Una Pregunta de Tu Vida','Cada volumen parte de una pregunta real: trabajo, amor, opinión ajena, dolor, disciplina o sentido.'],
  ['history','Escenas Reales de Su Vida','El profesor que dejó la cátedra, Lou Salomé, Sils-Maria: episodios reales contados como una buena historia.'],
  ['map','Fotos e Ilustraciones','Fotografías de época de dominio público e ilustraciones para ver cada idea y recordarla cuando la necesites.'],
  ['ex','Frases con Fuente','Cada cita viene con la obra de donde salió, y una página con lo que Nietzsche NO está diciendo.'],
  ['cal','Desafío de 7 Días','Cada volumen termina con un desafío práctico de siete días para llevar la lectura a la vida.'],
  ['day','Situaciones del Día a Día','El domingo por la noche, el mensaje en visto, el lunes que nunca llega: la filosofía empieza en tu rutina.']];
const benef=[
  ['Separa el trabajo que elegiste','del camino por el que solo te dejaste llevar.'],
  ['Descubre si amas o necesitas,','y por qué algunas amistades terminan sin que nadie tenga la culpa.'],
  ['Revisa de quién es la voz en tu cabeza','antes de repetir lo que todos dicen.'],
  ['Pregúntate qué hacer con el dolor,','en lugar de solo esperar que pase.'],
  ['Cambia la disciplina del castigo','por la disciplina de quien construye.'],
  ['Encuentra tu porqué,','porque quien tiene un porqué soporta casi cualquier cómo.']];
const ideal=[
  ['Sientes que vives en piloto automático','Quieres saber cuánto de tu rutina elegiste de verdad y cuánto solo seguiste.'],
  ['Te importa demasiado lo que piensan los demás','Quieres separar tu voz de la voz de los otros antes de decidir.'],
  ['Pasas por una etapa difícil','Quieres una forma de mirar el dolor que no sea romantizarlo ni huir de él.'],
  ['Empiezas cosas y las abandonas','Quieres una disciplina que no dependa de gritarte a ti mismo.'],
  ['Siempre quisiste leer a Nietzsche','Pero las obras originales te parecen difíciles y no sabes por dónde empezar.'],
  ['Prefieres algo práctico e ilustrado','Sin lenguaje de universidad: lectura corta, con ejemplos y ejercicios para la semana.']];
const receber=[
  ['6 Libros Digitales Ilustrados','Trabajo, Relaciones, La opinión de los demás, Sufrimiento, Disciplina y Sentido.'],
  ['Seis Preguntas de Tu Vida','Trabajo, amor, opinión ajena, dolor, disciplina y sentido, una por libro.'],
  ['Escenas Reales de Su Vida','Quién fue Nietzsche, qué enfrentó y qué sigue enseñando hoy.'],
  ['Frases con Fuente','Cada cita con la obra de origen, sin frases falsas de internet.'],
  ['Desafío Práctico de 7 Días','Un desafío al final de cada volumen para llevar la lectura a la práctica.'],
  ['Lectura en el Celular o la Computadora','Archivos en PDF para leer en el celular, la tablet o la computadora, o para imprimir.']];
const base=['6 libros digitales ilustrados','Trabajo, Relaciones, La opinión de los demás, Sufrimiento, Disciplina y Sentido','Escenas reales, fotos de época y frases con fuente','Desafío práctico de 7 días en cada volumen','PDF para leer en el celular, la tablet o la computadora','Acceso inmediato en tu correo','Pago único, sin mensualidades'];
const bonus=[
  {img:'capa-6',v:0,t:'Cuaderno “Llega a Ser Quien Eres”: 42 Días de Práctica',short:'Cuaderno “Llega a ser quien eres” (42 días)',
   d:'Una página por día, en seis módulos, uno para cada libro. Cada día tiene una tarea corta y cuatro campos: lo que hiciste, lo que notaste, una frase para guardar y cuánto fuiste tú mismo hoy.',
   c:['42 días de práctica en 6 módulos','Evaluación al inicio y al final','Llénalo en el PDF o imprímelo']},
  {img:'bonus-1',v:7,t:'El Ritual Matutino de 10 Minutos',short:'El Ritual Matutino de 10 minutos',
   d:'Cinco pasos para empezar el día eligiendo, antes de que el celular elija por ti: la ventana, la pregunta, el cuerpo, la elección y la frase del día.',
   c:['5 pasos y versión de 3 minutos','Ficha para imprimir','Registro de 30 días']},
  {img:'bonus-2',v:7,t:'Las 50 Frases de Nietzsche, Explicadas',short:'Las 50 frases explicadas',
   d:'Frases que escribió de verdad, con la obra de origen, lo que quiso decir y cómo usarlas en el día. Y las que circulan con su nombre sin ser suyas.',
   c:['50 frases en 6 temas','Obra de origen de cada una','Las frases falsas más famosas']},
  {img:'bonus-3',v:5,t:'Glosario Ilustrado de Nietzsche',short:'Glosario Ilustrado',
   d:'Superhombre, amor fati, eterno retorno, nihilismo y 16 términos más, cada uno con dibujo, ejemplo del día a día y el error más común.',
   c:['20 términos de la A a la Z','Un dibujo por concepto','Mapa de cómo se conectan las ideas']},
  {img:'bonus-4',v:7,t:'El Mapa de las Creencias',short:'El Mapa de las Creencias',
   d:'Un ejercicio en 4 etapas para descubrir de dónde vienen las ideas que mandan en tu vida y decidir cuáles se quedan contigo.',
   c:['4 etapas: levantar, rastrear, pesar y decidir','48 creencias comunes en 6 áreas','Ejemplo resuelto paso a paso']}
];
const faq=[
  ['¿Por qué libro empiezo?','Por el tema que más te pesa ahora. Si el trabajo perdió sentido, abre el Volumen 1. Si tu cabeza vive en la opinión de los demás, el Volumen 3. Cada libro se puede leer por separado.'],
  ['¿El material es físico o digital? ¿Puedo leerlo en el celular?','Es 100% digital. Los libros son PDF para leer en el celular, la tablet o la computadora, y también puedes imprimir las páginas del cuaderno para llenarlas a mano.'],
  ['¿Necesito haber leído filosofía?','No. Los libros están hechos para quien nunca leyó a Nietzsche. Cada volumen explica el contexto, y el Glosario Ilustrado del Plan Completo explica los términos más difíciles.'],
  ['¿Son traducciones de las obras de Nietzsche?','No. Son guías contemporáneas escritas en español, con su historia, las ideas explicadas y ejercicios para la vida de hoy. Las citas son fragmentos cortos, siempre con la obra de origen.'],
  ['¿Cuál es la diferencia entre el Plan Básico y el Plan Completo?','El Plan Básico tiene los 6 libros ilustrados. El Plan Completo suma 5 bonos: el Cuaderno “Llega a ser quien eres” de 42 días, el Ritual Matutino, las 50 frases explicadas, el Glosario Ilustrado y el Mapa de las Creencias, por solo US$ 5 más.'],
  ['¿Cómo recibo el material?','En cuanto se confirma el pago, el acceso llega al correo que pusiste en la compra. El precio está en dólares y tu banco hace la conversión a tu moneda.'],
  ['¿Puedo comprar desde mi país?','Sí. Funciona desde cualquier país de América Latina, con tarjeta de crédito o débito.'],
  ['¿Cómo funciona la garantía?','Tienes 7 días para conocer el material. Si no te gusta, solo pide el reembolso por correo dentro de ese plazo y te devolvemos todo el dinero.']];

const $=s=>document.querySelector(s);
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[k]}</svg>`;
const fig=(f,a,h)=>`<figure${h?' aria-hidden="true"':''}><img src="assets/${f}.webp" alt="${h?'':'Página de '+a}"><figcaption class="cap">${a}</figcaption></figure>`;
$('#rail').innerHTML='<div class="rail-track">'+capas.map(([f,a])=>fig(f,a)).join('')+capas.map(([f,a])=>fig(f,a,1)).join('')+'</div>';
$('#feat').innerHTML=feat.map(([i,t,d])=>`<div class="card">${svg(i)}<h3>${t}</h3><p>${d}</p></div>`).join('');
$('#benef').innerHTML=benef.map(([b,t])=>`<li><b>${b}</b> ${t}</li>`).join('');
$('#ideal').innerHTML=ideal.map(([t,d])=>`<div><i>✓</i><h3>${t}</h3><p>${d}</p></div>`).join('');
$('#receber').innerHTML=receber.map(([b,t])=>`<li><b>${b}</b><br>${t}</li>`).join('');
$('#bonus').innerHTML=bonus.map((b,n)=>`<article class="b"><span class="num">Bono 0${n+1}</span><img class="cover" src="assets/${b.img}-400.webp" alt="${b.t}"><h3>${b.t}</h3><p>${b.d}</p><ul class="checks">${b.c.map(x=>`<li>${x}</li>`).join('')}</ul><footer><span>${b.v?`<s>US$ ${b.v}</s> Gratis en el`:'Incluido en el'}</span> <b>Plan completo</b></footer></article>`).join('');
document.querySelectorAll('[data-list=base]').forEach(u=>u.innerHTML=base.map(x=>`<li>${x}</li>`).join(''));
$('#semBonus').innerHTML=bonus.map(b=>`<li>${b.short}</li>`).join('');
$('#comBonus').innerHTML=bonus.map((b,n)=>`<li><b>Bono 0${n+1}:</b> ${b.short}</li>`).join('');
$('#faq').innerHTML=faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
}

// Links del checkout (Kiwify).
const CHECKOUT = {
  basico: "",                                  // Plan Básico · US$ 7 (falta el link)
  completo: "https://pay.kiwify.com/fbQIJ5o"   // Plan Completo · US$ 12
};

// Pasa al checkout los parámetros del anuncio (UTM, fbclid, etc.) para no perder el rastreo.
function linkCheckout(base) {
  const url = new URL(base);
  new URLSearchParams(location.search).forEach((valor, chave) => {
    if (!url.searchParams.has(chave)) url.searchParams.append(chave, valor);
  });
  return url.href;
}

document.querySelectorAll("a[data-checkout]").forEach(link => {
  const plano = link.dataset.checkout;
  if (CHECKOUT[plano]) link.href = linkCheckout(CHECKOUT[plano]);
  link.addEventListener("click", () => {
    if (typeof fbq === "function") fbq("trackCustom", "CliqueCheckout", { plano });
  });
});
