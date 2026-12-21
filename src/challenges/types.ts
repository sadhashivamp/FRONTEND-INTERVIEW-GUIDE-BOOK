export type Test = {
  call: string // a JavaScript expression run after the user's code (may use await)
  expected?: unknown
  throws?: string // expected error name, like "TypeError"
  hidden?: boolean
  compare?: 'exact' | 'sorted' // sorted: order of arrays doesn't matter
}

export type Challenge = {
  id: string
  title: string
  group: 'frontend' | 'dsa'
  difficulty: 'Easy' | 'Medium' | 'Hard'
  tags: string[]
  description: string // paragraphs separated by blank lines; `code` in backticks
  starter: string
  tests: Test[]
  hints: string[]
  solution: string
  complexity: string
  topic?: string // slug of a related topic in the guide
}
