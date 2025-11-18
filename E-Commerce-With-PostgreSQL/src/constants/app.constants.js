const STATUS_CODE = {
  OK: 200,
  CREATED: 201,
  ACCEPTED_PROCESSING: 202,
  BAD_REQUEST: 400,
  UNAUTHENTICATED: 401,
  UNAUTHORIZED: 403,
  NOT_FOUND: 404,
};

const RESPONSE_MESSAGE = {
  OK: "Request Successfull",
  CREATED: "Resource Created",
  ACCEPTED_PROCESSING: "Request accepted and processing",
  BAD_REQUEST: "Invalid data or Syntax",
  UNAUTHENTICATED: "Unauthenticated: Requires Login/Signup",
  UNAUTHORIZED: "Unauthorized: Requires Persmission",
  NOT_FOUND: "Resource not found",
};

const DEFAULT_ROLE = "customer";
export { RESPONSE_MESSAGE, STATUS_CODE, DEFAULT_ROLE };
