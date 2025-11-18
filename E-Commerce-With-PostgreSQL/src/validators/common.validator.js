import Joi from "joi";

const paginationSchema = Joi.object({
  page: Joi.number().min(1).default(1),
  limit: Joi.number().min(1).default(10),
}).unknown(true);

export { paginationSchema };
