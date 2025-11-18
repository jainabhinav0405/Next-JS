import Joi from "joi";

const addToCartSchema = Joi.object({
  productId: Joi.string().required(),
  quantity: Joi.number().min(1).required(),
});

const updateCartSchema = Joi.object({
  quantity: Joi.number().min(1).required(),
});

export { addToCartSchema, updateCartSchema };
