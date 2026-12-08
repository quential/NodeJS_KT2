import multer from 'multer';
import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import config from '../config/index.js';

mkdirSync(config.productsUploadDir, { recursive: true })

const imageTypes = { 'image/jpeg': '.jpg', 'image/png': '.png' }

export default multer({
    storage: multer.diskStorage({
        destination: config.productsUploadDir,
        filename(req, file, callback) {
            callback(null, randomUUID() + imageTypes[file.mimetype])
        },
    }),
    limits: { fileSize: config.maxImageSize, files: 1 },
    fileFilter(req, file, callback) {
        if (!Object.hasOwn(imageTypes, file.mimetype)) {
            const error = new Error('Допустимы только изображения JPEG и PNG')
            error.status = 400
            return callback(error)
        }
        callback(null, true)
    },
})
