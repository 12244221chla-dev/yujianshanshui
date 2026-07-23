import { createContext, useContext, useState } from 'react'

const AssessmentContext = createContext(null)

export function AssessmentProvider({ children }) {
  const [answers, setAnswers] = useState({
    age: '56-60岁',
    trouble: [],
    season: '夏季避暑',
    days: '5-7天',
    budget: '3千-8千',
  })

  return (
    <AssessmentContext.Provider value={{ answers, setAnswers }}>
      {children}
    </AssessmentContext.Provider>
  )
}

export function useAssessment() {
  const ctx = useContext(AssessmentContext)
  if (!ctx) throw new Error('useAssessment must be used within AssessmentProvider')
  return ctx
}
