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
        const phrase = request.query.phrase;
        let phrasex = phrase.replace(/ /g, '+');
        const type = request.query.type;
        const url = `https://api.datamuse.com/words?${type}=${phrasex}&k=${process.env.DATAMUSE_KEY}`;
        const res = await fetch(url);
        const data = await res.json();
        return response.status(200).json(data);
    }
}
