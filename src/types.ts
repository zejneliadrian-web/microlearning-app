export interface QuizOption {
  text: string
  correct: boolean
}

export interface Lesson {
  id: string
  category: string
  title: string
  hook: string
  body: string
  funFact: string
  quiz: {
    question: string
    options: QuizOption[]
  }
}
