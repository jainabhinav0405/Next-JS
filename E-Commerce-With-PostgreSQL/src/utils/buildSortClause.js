const buildSortClause = (query) => {
  const { sort } = query;
  if (!sort) {
    return [["name", "ASC"]];
  }
  return sort.split(",").map((ele) => {
    const [field, order] = ele.split(":");
    return [field.trim(), (order || "ASC").toUpperCase()];
  });
};

export default buildSortClause;
