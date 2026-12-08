import multer from 'multer';

export default function errorHandler(err, req, res, next) {
    if (res.headersSent) return next(err)

    const status = err instanceof multer.MulterError ? 400 : (err.status || 500)
    let message = status >= 500 ? 'Внутренняя ошибка сервера' : err.message
    if (err.code === 'LIMIT_FILE_SIZE') message = 'Изображение должно быть не больше 2 МБ'
    if (err.type === 'entity.parse.failed') message = 'Некорректный JSON'
    if (status >= 500) console.error(err)

    res.status(status).json({ success: false, error: message })
}
