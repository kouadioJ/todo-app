export function displayOrder(list) {
  const byRank = (a, b) => a.rank - b.rank;
  const active = list.filter((task) => !task.completed).sort(byRank);
  const completed = list.filter((task) => task.completed).sort(byRank);
  return [...active, ...completed];
}
