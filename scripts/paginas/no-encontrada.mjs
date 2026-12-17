import { documento } from '../lib/site.mjs';

export function pagina404() {
  const cuerpo = `<header class="hero-pagina hero-pagina--404">
  <div class="contenedor">
    <p class="etiqueta etiqueta--hero">Error 404 · Fuera del expediente</p>
    <h1>Esta página no está <em>en el expediente</em>.</h1>
    <p class="hero-pagina-bajada">La dirección no existe o cambió. El contenido que buscabas puede estar en el mapa del argumento o en una de las salas abiertas.</p>
    <div class="hero-acciones">
      <a class="boton boton--tinta boton--grande" href="/">Volver a la portada →</a>
      <a class="boton boton--contorno" href="/mapa/">Ver el mapa del argumento</a>
    </div>
  </div>
</header>
<section class="seccion">
  <div class="contenedor">
    <p class="etiqueta">Atajos</p>
    <div class="cuatro-columnas">
      <a class="tarjeta-atajo" href="/salas/naturaleza-coopera/"><strong>Sala 01</strong><span>La naturaleza coopera</span></a>
      <a class="tarjeta-atajo" href="/salas/redes/"><strong>Sala 04</strong><span>Las redes no necesitan centro</span></a>
      <a class="tarjeta-atajo" href="/salas/producir/"><strong>Sala 06</strong><span>Producir sin sobreproducir</span></a>
      <a class="tarjeta-atajo" href="/fuentes/"><strong>Fuentes</strong><span>Bibliografía y datos abiertos</span></a>
    </div>
  </div>
</section>`;

  return documento({
    titulo: 'Página no encontrada',
    descripcion: 'La página buscada no está en el expediente de Isotropía.',
    ruta: '/404.html',
    cuerpo,
    noindex: true,
    bodyClass: 'pagina-404'
  });
}
