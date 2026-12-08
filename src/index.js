import express from 'express';
import { pathToFileURL } from 'node:url';
import config from './config/index.js';
import logger from './middleware/logger.js';
import errorHandler from './middleware/errorHandler.js';
import router from './routes/products.js';

const app = express()
app.use(logger)
app.use(express.json())
app.use('/uploads/products', express.static(config.productsUploadDir))
app.use('/api', router)
app.use((req, res) => {
    res.status(404).json({ success: false, error: 'Маршрут не найден' })
})
app.use(errorHandler)

export default app

// При импорте в тестах сервер запускается на свободном порту отдельно.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    app.listen(config.port, () => console.log(`Сервер запущен на ${config.port} порту: http://127.0.0.1:${config.port}`))
}
