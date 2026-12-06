import type { AppEntry } from './models/app-entry';

// Elenco delle app. Per aggiungerne una, copia un blocco e cambia i valori.
// "repo" è il link alla repository GitHub dell'app (per ora punta a GitHub, poi cambialo).
// "tags" sono le tecnologie usate: ognuna ha il link alla sua documentazione.
// "icon" contiene il disegno SVG (viewBox 24x24, stile linee).
// "backendUrl" (facoltativo) è il backend da risvegliare appena si apre il portfolio.
export const APPS: AppEntry[] = [
    {
        name: 'Costruttore di statistiche',
        description: "Piattaforma di reporting interattivo che utilizza l'intelligenza artificiale e il tool calling per generare report personalizzati da richieste in linguaggio naturale.",
        url: 'https://angelapedicini.github.io/portfolio/statbuilder/',
        repo: 'https://github.com/angelapedicini/statbuilder_fe',
        status: 'Online',
        backendUrl: import.meta.env.VITE_STATBUILDER_API_URL,
        tags: [
            { name: 'ASP.NET Core', url: 'https://learn.microsoft.com/aspnet/core/' },
            { name: 'C#', url: 'https://learn.microsoft.com/dotnet/csharp/' },
            { name: 'TypeScript', url: 'https://www.typescriptlang.org/docs/' },
            { name: 'PostgreSQL', url: 'https://www.postgresql.org/docs/' },
            { name: 'Microsoft.Extensions.AI', url: 'https://learn.microsoft.com/dotnet/ai/microsoft-extensions-ai' },
            { name: 'Gemini', url: 'https://ai.google.dev/gemini-api/docs' },
            { name: 'Groq', url: 'https://console.groq.com/docs/overview' },
            { name: 'Function Calling', url: 'https://ai.google.dev/gemini-api/docs/function-calling' }
        ],
        icon: '<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6" rx="1"/><rect x="13" y="8" width="3" height="10" rx="1"/><rect x="19" y="4" width="3" height="14" rx="1"/>'
    },
    {
        name: 'Helpdesk',
        description: "Applicazione per la gestione delle richieste di assistenza: consente di creare, assegnare e monitorare le segnalazioni. Il pulsante reindirizza all'applicazione esterna: https://angelapedicinidev-portfolio.vercel.app/helpdesk.",
        url: 'https://angelapedicinidev-portfolio.vercel.app/helpdesk',
        repo: 'https://github.com/angelapedicini/helpdesk',
        status: 'Online',
        tags: [
            { name: 'Next.js', url: 'https://nextjs.org/docs' },
            { name: 'TypeScript', url: 'https://www.typescriptlang.org/docs/' },
            { name: 'Material UI', url: 'https://mui.com/material-ui/getting-started/' },
            { name: 'GraphQL', url: 'https://graphql.org/learn/' },
            { name: 'Prisma', url: 'https://www.prisma.io/docs' },
            { name: 'PostgreSQL', url: 'https://www.postgresql.org/docs/' },
            { name: 'CASL', url: 'https://casl.js.org/v7/en/' }
        ],
        icon: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>'
    }
];