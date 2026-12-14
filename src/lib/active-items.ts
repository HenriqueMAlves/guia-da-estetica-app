// A API não filtra nem ordena os itens incluídos em dietas e treinos
export function activeByCreation<
  T extends { active: boolean; createdAt: string },
>(items: T[]): T[] {
  return items
    .filter((item) => item.active)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}
