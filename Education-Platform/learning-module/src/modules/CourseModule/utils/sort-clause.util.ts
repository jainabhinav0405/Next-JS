export function makeSortClause(sortQuery: string | undefined): [string, string][] {
    console.log(sortQuery);
  if (!sortQuery) return [["title","ASC"]];

  return sortQuery.split(',').map((clause) => {
    const [field, direction] = clause.split(':');
    const sortDirection = direction?.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
    return [field.trim(), sortDirection];
  });
}
