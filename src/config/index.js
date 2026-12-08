import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url)), quiet: true })

export default {
    port: Number(process.env.PORT) || 3000,
    productsUploadDir: fileURLToPath(new URL('../../uploads/products/', import.meta.url)),
    maxImageSize: 2 * 1024 * 1024,
}
