import { useGoals } from './useGoals'

export function useStats() {
  const { data: goals = [] } = useGoals()
  
  const total = goals.length
  const completed = goals.filter(g => g.completed).length
  const avgProgress = total > 0
    ? Math.round(goals.reduce((sum, g) => sum + (g.completed ? 100 : g.progress), 0) / total)
    : 0

  return { total, completed, avgProgress }
}