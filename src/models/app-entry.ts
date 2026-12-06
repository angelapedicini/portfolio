export interface AppTag {
    name: string;
    url: string;
}

export interface AppEntry {
    name: string;
    description: string;
    /** Link dell'app live (il pulsante "Apri"). */
    url: string;
    /** Repository GitHub dell'app. */
    repo: string;
    status: string;
    /** Tecnologie usate, ognuna con il link alla sua documentazione. */
    tags: AppTag[];
    /** Disegno SVG (viewBox 24x24, stile linee). */
    icon: string;
    /** Base URL del backend da risvegliare all'apertura del portfolio (se l'app ne ha uno in sospensione). */
    backendUrl?: string;
}