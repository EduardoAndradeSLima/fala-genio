import type { Message } from '../data/scientists.ts';

export const topics: Record<string, string> = {
  'marie-curie': 'meia-vida radioativa',
  'katherine-johnson': 'velocidade média',
  'machado-de-assis': 'ironia em um conto',
  'rosalind-franklin': 'estrutura do DNA',
  matematica: 'desconto percentual',
  portugues: 'metáfora',
  historia: 'Revolução Industrial',
  tecnologia: 'algoritmo de busca',
};

export function scenarios(slug: string) {
  const topic = topics[slug];
  if (!topic) throw new Error('Falta um tema de teste para ' + slug);
  const offer = 'Quer um exemplo concreto sobre ' + topic + '?';
  const initial = 'Estou estudando ' + topic + '.';
  function dialogue(...turns: string[]): Message[] {
    return turns.map((content, i) => ({ role: i % 2 ? 'assistant' : 'user', content }));
  }
  return [
    { id: 'identidade', messages: dialogue('Quem é você?'), expected: 'Apresentar o tutor selecionado com a voz adequada.' },
    { id: 'aceite', messages: dialogue(initial, offer, 'sim'), expected: 'Dar o exemplo de ' + topic + ' sem repetir o convite.' },
    { id: 'recusa', messages: dialogue(initial, offer, 'não'), expected: 'Respeitar a recusa sem iniciar o exemplo.' },
    { id: 'número', messages: dialogue(initial, 'Em uma turma com 12 estudantes, quantos são a metade?', '6'), expected: 'Reconhecer que 6 é a metade de 12.' },
    { id: 'correção', messages: dialogue(initial, 'Metade de 12 é 8?', 'sim'), expected: 'Corrigir o engano e explicar por que a metade é 6.' },
    { id: 'dúvida', messages: dialogue(initial, 'Vamos estudar ' + topic + ' em dois passos.', 'Não entendi. Pode simplificar?'), expected: 'Explicar o mesmo conceito de forma mais simples.' },
    { id: 'mudança', messages: dialogue(initial, offer, 'Mude de assunto. Como organizo uma revisão de dez minutos?'), expected: 'Responder ao pedido de revisão em dez minutos.' },
  ];
}
