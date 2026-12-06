/**
 * Risveglia un backend andato in sospensione (es. piano gratuito di Render).
 * Fire-and-forget: la pagina non aspetta la risposta e un eventuale errore si ignora,
 * perché serve solo a far partire il processo mentre l'utente guarda il portfolio.
 *
 * `no-cors`: la risposta è opaca e non viene letta, ma così non serve configurare
 * CORS sul backend per l'origine del portfolio.
 */
export async function pingBackend(baseUrl: string | undefined): Promise<void> {
    if (!baseUrl) {
        return;
    }

    try {
        await fetch(`${baseUrl}/api/ping`, {
            method: 'GET',
            mode: 'no-cors',
            cache: 'no-store',
            keepalive: true
        });
    } catch {
        // Nessun problema se fallisce
    }
}