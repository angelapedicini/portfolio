import { PortfolioApp } from './components/portfolio-app/portfolio-app';
import './styles/base.css';
import './styles/portfolio.css';

const root = document.querySelector<HTMLDivElement>('#app');

if (!root) {
    throw new Error('Elemento app non trovato.');
}

new PortfolioApp(root);