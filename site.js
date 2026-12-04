
// Inserta la URL HTTPS del checkout.
const cfg = Object.assign({checkout: ""}, window.oferta instanceof Element ? {} : window.oferta);
if(cfg.checkout.startsWith("https://")){const a=document.createElement("a");a.href=cfg.checkout;a.className="btn";a.textContent="Comprar el box por US$ 12 →";document.querySelector("#compra").replaceChildren(a)}
function atualizar(){const rect=document.querySelector("#oferta").getBoundingClientRect();document.querySelector(".sticky").hidden=scrollY<innerHeight||rect.top<innerHeight&&rect.bottom>0}addEventListener("scroll",atualizar,{passive:true});addEventListener("resize",atualizar);atualizar();

const stage = document.querySelector(".stage");
const motion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
function resetTilt() {
  stage.style.removeProperty("--yaw");
  stage.style.removeProperty("--pitch");
}
stage.addEventListener("pointermove", event => {
  if (!motion.matches || event.pointerType === "touch") return;
  const box = stage.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  stage.style.setProperty("--yaw", (x * 8).toFixed(2) + "deg");
  stage.style.setProperty("--pitch", (-y * 6).toFixed(2) + "deg");
});
stage.addEventListener("pointerleave", resetTilt);
motion.addEventListener("change", resetTilt);

// Link del checkout: cámbialo aquí y todos los botones de compra (con data-checkout) pasan a usar la nueva dirección.
const CHECKOUT_URL = "https://pay.kiwify.com/fbQIJ5o"; // Checkout Kiwify (solo el botón de la sección de la oferta)

// Pasa al checkout los parámetros que vinieron del anuncio (UTM, fbclid, etc.) para no perder el rastreo.
function linkCheckout() {
  const url = new URL(CHECKOUT_URL);
  new URLSearchParams(location.search).forEach((valor, chave) => {
    if (!url.searchParams.has(chave)) url.searchParams.append(chave, valor);
  });
  return url.href;
}
if (CHECKOUT_URL.startsWith("https://")) {
  const destinoCheckout = linkCheckout();
  document.querySelectorAll("a[data-checkout]").forEach(link => { link.href = destinoCheckout; });
}


// Cuenta en Meta quién hizo clic para ir al checkout. Evento propio para no duplicar el InitiateCheckout que el checkout ya envía.
document.querySelectorAll("a[data-checkout]").forEach(link => {
  link.addEventListener("click", () => {
    if (typeof fbq === "function") fbq("trackCustom", "CliqueCheckout");
  });
});
