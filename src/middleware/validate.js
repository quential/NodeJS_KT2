import Joi from 'joi';

const productFields = {
    name: Joi.string().trim().min(2).max(100),
    price: Joi.number().strict().greater(0),
    category: Joi.string().valid('electronics', 'clothing', 'food', 'other'),
    stock: Joi.number().strict().integer().min(0),
    description: Joi.string().max(500).allow(''),
}

export const productSchema = Joi.object({
    ...productFields,
    name: productFields.name.required(),
    price: productFields.price.required(),
    category: productFields.category.required(),
    stock: productFields.stock.default(0),
    description: productFields.description.default(''),
}).required()

export const patchSchema = Joi.object(productFields).min(1).required()

export const querySchema = Joi.object({
    category: productFields.category,
    minPrice: Joi.number().min(0),
    maxPrice: Joi.number().min(0).when('minPrice', {
        is: Joi.exist(), then: Joi.number().min(Joi.ref('minPrice')),
    }),
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    name: Joi.string().trim(),
    sortBy: Joi.string().valid('id', 'name', 'price', 'category'),
    order: Joi.string().valid('asc', 'desc'),
})

export default function validate(schema, source = 'body') {
    return (req, res, next) => {
        const { error, value } = schema.validate(req[source], { abortEarly: false })
        if (error) {
            return res.status(400).json({
                success: false,
                error: 'Ошибка валидации',
                details: error.details.map(detail => ({
                    field: detail.path.join('.'), message: detail.message,
                })),
            })
        }
        // В Express 5 req.query доступен только для чтения.
        if (source === 'query') req.validatedQuery = value
        else req[source] = value
        next()
    }
}
