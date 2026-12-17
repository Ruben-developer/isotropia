import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

export function leer(rutaRelativa) {
  return fs.readFileSync(path.join(RAIZ, rutaRelativa), 'utf8');
}

export function leerContenido(archivo) {
  return leer(path.join('contenido', archivo));
}

export const DOC = {
  sala01: leerContenido('sala-01.md'),
  sala04: leerContenido('sala-04.md'),
  sala06: leerContenido('sala-06.md'),
  caso: leerContenido('caso-cybersyn.md'),
  testigos: leerContenido('testigos.md'),
  objeciones: leerContenido('objeciones.md'),
  taller: leerContenido('taller.md'),
  mapa: leerContenido('mapa.md'),
  tablero: JSON.parse(leerContenido('tablero.json'))
};

export function datosTablero() {
  return DOC.tablero.datos;
}
