/** Cerca un elemento e lancia un errore chiaro se manca. */
export function getElement<T extends HTMLElement = HTMLElement>(
    root: ParentNode,
    selector: string
): T {
    const element = root.querySelector<T>(selector);

    if (!element) {
        throw new Error(`Elemento ${selector} non trovato.`);
    }

    return element;
}