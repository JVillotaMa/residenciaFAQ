export interface FAQ {
  id: string;
  pregunta: string;
  respuesta: string;
  categoria?: string;
}

export interface FAQResponse {
  faqs: FAQ[];
  total: number;
} 