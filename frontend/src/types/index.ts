export interface Document {
  id: string
  title: string
  description?: string
  file_size: number
  chunk_count: number
  created_at: string
}

export interface SourceReference {
  document_id: string
  document_title: string
  chunk_index: number
  text: string
  relevance_score: number
}

export interface AnswerResponse {
  question: string
  answer: string
  sources: SourceReference[]
  model: string
  processing_time_ms: number
}

export interface QuestionRequest {
  question: string
  document_ids?: string[]
  top_k?: number
}
