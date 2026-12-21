import { errorHandler } from './error-handler';
import { allowCors } from './allowCors';

export { apiHandler };

function apiHandler(handler) {
    return async (req, res) => {
        try {
            await allowCors(req, res);
            await handler(req, res);
        } catch (err) {
            // global error handler
            console.log(`Found error ${err}`);
            errorHandler(err, res);
        }
    }
}
