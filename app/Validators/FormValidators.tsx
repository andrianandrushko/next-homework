import Joi from "joi";

export const FormValidator = Joi.object({
    brand: Joi.string().required().min(3).messages({
        'string.pattern.base': 'Brand must be at least 3 characters',
    }),
    price: Joi.number().required().min(10000).max(100000).messages({
        'number.min': 'Price must be at least 10000',
        'number.max': 'Price must be at least 100000',
    }),
    year: Joi.number().required().min(2000).max(2026).messages({
        'number.min': 'Year must be at least 2000',
        'number.max': 'Year must be at least 2026',
    })
})


export default FormValidator