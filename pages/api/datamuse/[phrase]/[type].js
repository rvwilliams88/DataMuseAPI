import { apiHandler } from "@/lib/api-handler";

export default apiHandler(handler);

async function handler(request, response) {
    switch (request.method) {
        case 'GET':
            return getWords();
        case "OPTIONS":
            return response.status(204).end();
        default:
            return response.status(405).end(`Method ${request.method} Not Allowed`)
    }

    async function getWords() {
        try {
            const phrase = request.query.phrase;
            const type = request.query.type;
            if (!phrase || !type) {
                return response.status(400).json({
                    error: "Missing phrase or type"
                });
            }
            const max = request.query.max || '';
            let phrasex = phrase.replace(/ /g, '+');
            const url = `https://api.datamuse.com/words?${type}=${phrasex}&max=${max}&k=${process.env.DATAMUSE_KEY}`;
            const res = await fetch(url);
            if (!res.ok) {
                const errorText = await res.text();

                console.error(`Datamuse error ${res.status}: ${errorText}`);

                return response.status(res.status).json({
                    error: "Datamuse request failed",
                    status: res.status
                });
            }
            const data = await res.json();
            return response.status(200).json(data);
        } catch (error) {
            console.error("Datamuse API error:", error);

            return response.status(502).json({
                error: "Unable to retrieve words from Datamuse"
            });
        }
    }
}
