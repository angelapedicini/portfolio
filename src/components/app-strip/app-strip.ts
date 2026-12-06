import type { AppEntry } from '../../models/app-entry';

/** Crea la "striscia" di una app: icona, titolo, stato, descrizione, tecnologie e link. */
export function createAppStrip(app: AppEntry): HTMLElement {
    const strip = document.createElement('div');
    strip.className = 'strip';

    const icon = document.createElement('div');
    icon.className = 'strip-icon';
    icon.setAttribute('aria-hidden', 'true');
    // app.icon è un frammento SVG statico definito in apps.ts
    icon.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'
        + app.icon + '</svg>';

    const body = document.createElement('div');
    body.className = 'strip-body';

    const head = document.createElement('div');
    head.className = 'strip-head';

    const title = document.createElement('h2');
    title.textContent = app.name;

    const status = document.createElement('span');
    status.className = 'status';
    const dot = document.createElement('span');
    dot.className = 'dot';
    status.append(dot, app.status);

    head.append(title, status);

    const description = document.createElement('p');
    description.textContent = app.description;

    const tags = document.createElement('div');
    tags.className = 'tags';
    for (const tag of app.tags) {
        const link = document.createElement('a');
        link.className = 'tag';
        link.href = tag.url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = tag.name;
        link.title = `Documentazione di ${tag.name}`;
        tags.appendChild(link);
    }

    body.append(head, description, tags);

    const actions = document.createElement('div');
    actions.className = 'strip-actions';

    const open = document.createElement('a');
    open.className = 'open';
    open.href = app.url;
    open.textContent = 'Apri';

    const repo = document.createElement('a');
    repo.className = 'repo';
    repo.href = app.repo;
    repo.target = '_blank';
    repo.rel = 'noopener';
    repo.textContent = 'Codice';
    repo.setAttribute('aria-label', `Codice di ${app.name} su GitHub`);

    actions.append(open, repo);

    strip.append(icon, body, actions);
    return strip;
}