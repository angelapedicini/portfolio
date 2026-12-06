import { APPS } from '../../apps';
import { pingBackend } from '../../services/api';
import { getElement } from '../../utils/dom';
import { createAppStrip } from '../app-strip/app-strip';
import appTemplate from './portfolio-app-template.html?raw';

export class PortfolioApp {
    constructor(root: HTMLElement) {
        // Prima di tutto: i backend in sospensione partono mentre la pagina si disegna
        this.wakeBackends();

        root.innerHTML = appTemplate;

        const list = getElement(root, '#apps');
        for (const app of APPS) {
            list.appendChild(createAppStrip(app));
        }
    }

    /** Un solo ping per backend, anche se più app lo condividono. */
    private wakeBackends(): void {
        const urls = new Set(APPS.map(app => app.backendUrl).filter(Boolean));

        for (const url of urls) {
            void pingBackend(url);
        }
    }
}