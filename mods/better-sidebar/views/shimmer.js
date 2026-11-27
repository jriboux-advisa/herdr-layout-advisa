// Ajout perso : un texte coloré parcouru par une vague plus claire, animée
// nativement (pas de minuterie). Les animations natives ne changent pas une
// couleur : une fenêtre étroite glisse sur le texte (boucle « left ») et laisse
// voir une copie claire du texte, qui recule d'autant dans la fenêtre (même
// période, linéaire) pour rester alignée sur l'original. La boucle fait l'aller
// et le retour.
import { div } from "gpui-kit";

const BAND = 28; // largeur de la vague, px
const CHAR = 7; // largeur moyenne d'un caractère du texte de la barre, px

// Le texte n'a pas de largeur imposée : coupé seulement au bout de la ligne.
export function Shimmer(text, base, bright) {
  const w = Math.ceil(text.length * CHAR);
  const period = Math.max(1400, w * 16);
  const motion = (from, to) => ({ from, to, period, easing: "linear" });
  return div()
    .relative()
    .min_w(0)
    .overflow_hidden()
    .child(div().truncate().text_color(base).child(text))
    .child(
      div()
        .absolute()
        .top(0)
        .bottom(0)
        .w(BAND)
        .overflow_hidden()
        .loop("left", motion(-BAND, w))
        .child(
          div()
            .absolute()
            .top(0)
            .w(w)
            .whitespace_nowrap()
            .text_color(bright)
            .loop("left", motion(BAND, -w))
            .child(text),
        ),
    );
}
