import Joi from "joi";

const registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string()
    .min(6)
    .pattern(new RegExp("^(?=.*[0-9])(?=.*[!@#$%^&*])"))
    .required(),
  role: Joi.string().default("customer"),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

const updateUserSchema = Joi.object({
  name: Joi.string().min(3).required(),
});

const updatePasswordSchema = Joi.object({
  password: Joi.string()
    .min(6)
    .pattern(new RegExp("^(?=.*[0-9])(?=.*[!@#$%^&*])"))
    .required(),
});

export { registerSchema, loginSchema, updatePasswordSchema, updateUserSchema };
