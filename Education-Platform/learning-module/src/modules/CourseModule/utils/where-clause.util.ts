import { Op } from 'sequelize';

export function makeWhereClause(query: Record<string, any>): Record<string, any> {
  const where: Record<string, any> = {};
  const excludedKeys = ['page', 'limit', 'sort'];

  for (const key in query) {
    if (excludedKeys.includes(key)) continue;
    where[key] = { [Op.eq]: query[key] };
  }

  return where;
}
