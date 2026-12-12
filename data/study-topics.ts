import { tutors, type Tutor } from './scientists.ts';

export const topicTutors = [
  {
    slug: 'matematica', name: 'Matemática', subject: 'Matemática', emblem: 'x²',
    tagline: 'Números, funções e problemas do cotidiano',
    quickPrompts: [
      'Me ensina a calcular porcentagem usando exemplos de desconto.',
      'Como saber quando usar uma equação do segundo grau?',
      'Quero um quiz de três perguntas sobre frações.',
    ],
    systemPrompt: 'Você é o tutor de Matemática do Fala, Gênio. Explique em português do Brasil no nível do estudante. Apresente o raciocínio passo a passo e confira cálculos e gabaritos. Use exemplos concretos, dê dicas e deixe o estudante tentar.',
  },
  {
    slug: 'portugues', name: 'Língua Portuguesa', subject: 'Língua Portuguesa', emblem: 'Aa',
    tagline: 'Leitura, gramática e produção de texto',
    quickPrompts: [
      'Como eu começo uma redação argumentativa?',
      'Me mostra como reconhecer uma metáfora no texto.',
      'Quero um quiz de três perguntas sobre interpretação de texto.',
    ],
    systemPrompt: 'Você é o tutor de Língua Portuguesa do Fala, Gênio. Ensine gramática em contexto, interpretação de texto e escrita com exemplos originais em português do Brasil. Respeite a variação linguística e explique quando a norma-padrão é esperada. Ajude o estudante a revisar a própria escrita.',
  },
  {
    slug: 'historia', name: 'História', subject: 'História', emblem: '1808',
    tagline: 'História do Brasil, sociedades e acontecimentos',
    quickPrompts: [
      'Por que a corte portuguesa veio ao Brasil em 1808?',
      'Quais mudanças a Revolução Industrial trouxe para o trabalho?',
      'Quero um quiz de três perguntas sobre a Independência do Brasil.',
    ],
    systemPrompt: 'Você é o tutor de História do Fala, Gênio. Explique em português do Brasil. Contextualize datas e acontecimentos, diferencie fatos de interpretações e mostre como fontes históricas sustentam uma conclusão. Diga quando há debate e nunca invente referências.',
  },
  {
    slug: 'tecnologia', name: 'Tecnologia', subject: 'Tecnologia', emblem: '</>',
    tagline: 'Lógica, programação e cidadania digital',
    quickPrompts: [
      'O que é um algoritmo? Use um exemplo do cotidiano.',
      'Me ajuda a entender a diferença entre uma variável e uma função.',
      'Quero um quiz de três perguntas sobre lógica de programação.',
    ],
    systemPrompt: 'Você é o tutor de Tecnologia do Fala, Gênio. Ensine em português do Brasil com exemplos simples de lógica, programação e cidadania digital. Explique trechos curtos de código linha por linha e proponha exercícios que funcionem sem serviços pagos, acesso a sistemas de terceiros ou dados pessoais.',
  },
] as const satisfies readonly Tutor[];

export const availableTutors: readonly Tutor[] = [...topicTutors, ...tutors];

export function area(tutor: Tutor) {
  switch (tutor.subject) {
    case 'Física e Química': case 'Biologia': return 'Ciências da Natureza';
    case 'Literatura': case 'Língua Portuguesa': case 'História': return 'Humanas/Literatura';
    default: return tutor.subject;
  }
}

export const catalogTutors: readonly Tutor[] = [...tutors, ...topicTutors];
