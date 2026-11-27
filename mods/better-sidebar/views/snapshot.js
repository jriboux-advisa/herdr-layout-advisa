// Ajout perso : une seule lecture de panes() par rendu. gpui-shell coupe un rendu
// de mod au-delà de 50 ms (« This view could not be re-rendered … interrupted »),
// et la barre relisait (et recopiait) tous les volets pour chaque agent, chaque
// onglet et chaque espace. Le mod agents livré a reçu le même correctif
// (herdrdev/herdr-app#485).
import { panes } from "herdr";

let inRender = false;
let cached = null;

// Pendant `fn`, panesNow() rend la même copie des volets ; hors rendu (minuteries,
// tâches), une lecture fraîche.
export function withPanesSnapshot(fn) {
  inRender = true;
  cached = null;
  try {
    return fn();
  } finally {
    inRender = false;
    cached = null;
  }
}

export function panesNow() {
  if (!inRender) return panes();
  return (cached ??= panes());
}
