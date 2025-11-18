import { Op } from "sequelize";
const buildWhereClause = function (query) {
  const where = {};

  if (query.minPrice || query.maxPrice) {
    where.price = {};
    if (query.minPrice) where.price[Op.gte] = query.minPrice;
    if (query.maxPrice) where.price[Op.lte] = query.maxPrice;
  }
  for (let key in query) {
    if (key == "brand" || key == "name")
      where[key] = { [Op.iLike]: query[key] };
  }
  return where;
};
export default buildWhereClause;
