import { message } from "../DOM/element"
export function setMessage(texte, isError = false) {
    message.textContent = texte
    if (isError) {
        // Si isError est vrai (true), elle ajoute la classe CSS "error" à l'élément. Cela permet, par exemple, d'afficher le texte en rouge via mon fichier CSS.
        message.classList.add("error")
    }
    else {
        // Si c'est faux, elle retire cette classe pour remettre le style normal
        message.classList.remove("error")
    }
}

