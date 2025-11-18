import { RESPONSE_MESSAGE, STATUS_CODE } from "../constants/app.constants.js";
import { ApiError } from "../utils/ApiError.js";

const validate = function (
  schema,
  property = "body",
  target = `validated${property}`
) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      allowUnknown: false,
    });
    console.log(error);

    if (error) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, error.details[0].message);
    }

    req[target] = value;
    next();
  };
};

export default validate;
