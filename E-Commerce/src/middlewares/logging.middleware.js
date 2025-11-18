const logRequest = function (req, res, next) {
  const logValue = `A ${req.method} request is made for ${req.url} from ${req.headers["user-agent"]}`;
  console.log(logValue);
  next();
};
export default logRequest;
