export type Question = {
  prompt: string;
  options: string[];
  correct: number;
  explanation: string;
};

export type Challenge = {
  id: string;
  title: string;
  category: 'Ciência' | 'História' | 'Tecnologia' | 'Matemática' | 'Língua Portuguesa';
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  minutes: number;
  xp: number;
  questions: Question[];
};

const q = (prompt: string, options: string[], correct: number, explanation: string): Question => ({ prompt, options, correct, explanation });

export const challenges: Challenge[] = [
  {
    id: 'grandes-descobertas', title: 'As grandes descobertas da ciência', category: 'Ciência', difficulty: 'Difícil', minutes: 5, xp: 250,
    questions: [
      q('Qual fenômeno foi central nas pesquisas de Marie Curie?', ['A radioatividade', 'A eletricidade', 'A gravidade', 'A evolução'], 0, 'Marie Curie investigou sistematicamente a radioatividade e descobriu, com Pierre Curie, o polônio e o rádio.'),
      q('A Fotografia 51 ajudou a revelar a estrutura de qual molécula?', ['Insulina', 'DNA', 'Penicilina', 'Artemisinina'], 1, 'Rosalind Franklin e Raymond Gosling produziram a imagem de difração de raios X que mostrou o padrão helicoidal do DNA.'),
      q('Qual cientista descobriu a artemisinina?', ['Tu Youyou', 'Vera Rubin', 'Nise da Silveira', 'Dorothy Hodgkin'], 0, 'Tu Youyou isolou a artemisinina a partir da Artemisia annua, transformando o tratamento da malária.'),
      q('O experimento de Chien-Shiung Wu demonstrou que qual simetria pode ser violada?', ['Paridade', 'Translação', 'Escala', 'Tempo orbital'], 0, 'O experimento com cobalto-60 mostrou a violação da paridade nas interações fracas.'),
      q('Dorothy Hodgkin usou principalmente qual técnica?', ['Microscopia óptica', 'Difração de raios X', 'Radiotelescopia', 'Cromatografia gasosa'], 1, 'A cristalografia por difração de raios X permitiu determinar estruturas como penicilina e vitamina B12.'),
      q('As curvas de rotação medidas por Vera Rubin apoiaram a existência de quê?', ['Energia solar', 'Matéria escura', 'Ondas sonoras', 'Antimatéria terrestre'], 1, 'As estrelas nas bordas das galáxias moviam-se rápido demais para a massa visível observada.'),
      q('Qual observação de Jane Goodall mudou a visão sobre chimpanzés?', ['Uso e fabricação de ferramentas', 'Respiração aquática', 'Hibernação anual', 'Visão ultravioleta'], 0, 'Goodall observou chimpanzés preparando e usando gravetos para obter cupins.'),
      q('O trabalho de Johanna Döbereiner reduziu a necessidade de qual insumo na soja?', ['Irrigação', 'Fertilizante nitrogenado', 'Luz solar', 'Sementes'], 1, 'A fixação biológica de nitrogênio permite que bactérias forneçam nitrogênio às plantas.'),
      q('Qual máquina inspirou as notas de Ada Lovelace?', ['Máquina Analítica', 'Telégrafo', 'Motor a vapor de Watt', 'Calculadora Pascalina'], 0, 'Ada descreveu o potencial da Máquina Analítica projetada por Charles Babbage.'),
      q('Katherine Johnson ficou conhecida por calcular principalmente o quê?', ['Trajetórias espaciais', 'Estruturas de proteínas', 'Climas antigos', 'Genomas'], 0, 'Seu trabalho em mecânica orbital foi decisivo em missões de Alan Shepard, John Glenn e Apollo.'),
    ],
  },
  {
    id: 'mulheres-ciencia', title: 'Mulheres que mudaram a ciência', category: 'Ciência', difficulty: 'Médio', minutes: 8, xp: 180,
    questions: [
      q('Quem foi a primeira pessoa a receber dois Prêmios Nobel?', ['Marie Curie', 'Ada Lovelace', 'Vera Rubin', 'Jane Goodall'], 0, 'Marie Curie recebeu o Nobel de Física em 1903 e o de Química em 1911.'),
      q('Quem fundou o Museu de Imagens do Inconsciente?', ['Bertha Lutz', 'Nise da Silveira', 'Tu Youyou', 'Rosalind Franklin'], 1, 'Nise da Silveira criou o museu a partir de trabalhos produzidos em terapia ocupacional.'),
      q('Quem atuou no Museu Nacional e pelo voto feminino no Brasil?', ['Bertha Lutz', 'Dorothy Hodgkin', 'Vera Rubin', 'Katherine Johnson'], 0, 'Bertha Lutz combinou carreira de naturalista com liderança pelos direitos das mulheres.'),
      q('Quem determinou a estrutura da vitamina B12?', ['Rosalind Franklin', 'Dorothy Hodgkin', 'Marie Curie', 'Tu Youyou'], 1, 'Dorothy Hodgkin resolveu a complexa estrutura da vitamina B12 por cristalografia.'),
    ],
  },
  {
    id: 'corrida-espacial', title: 'A corrida espacial', category: 'História', difficulty: 'Difícil', minutes: 10, xp: 250,
    questions: [
      q('Em qual agência Katherine Johnson começou a trabalhar em 1953?', ['ESA', 'NACA', 'CERN', 'NOAA'], 1, 'O NACA foi o antecessor da NASA e se transformou nela em 1958.'),
      q('Qual astronauta pediu que Johnson verificasse os cálculos eletrônicos de sua órbita?', ['Neil Armstrong', 'John Glenn', 'Yuri Gagarin', 'Alan Bean'], 1, 'John Glenn pediu a verificação manual antes da missão Friendship 7.'),
      q('Freedom 7 levou ao espaço qual astronauta?', ['Alan Shepard', 'John Glenn', 'Sally Ride', 'Mae Jemison'], 0, 'Alan Shepard tornou-se o primeiro norte-americano no espaço em 1961.'),
      q('O trabalho de Johnson também apoiou qual programa lunar?', ['Gemini Zero', 'Apollo', 'Viking', 'Voyager'], 1, 'Ela calculou trajetórias e encontros orbitais para o programa Apollo.'),
    ],
  },
  {
    id: 'invencoes-futuro', title: 'Invenções do futuro', category: 'Tecnologia', difficulty: 'Fácil', minutes: 5, xp: 120,
    questions: [
      q('A Máquina Analítica foi projetada para ser o quê?', ['Um tear industrial', 'Uma máquina de cálculo programável', 'Um rádio', 'Um microscópio'], 1, 'O projeto de Babbage reunia princípios de uma máquina de propósito geral.'),
      q('O algoritmo de Ada Lovelace trabalhava com quais números?', ['Primos', 'Bernoulli', 'Romanos', 'Binários apenas'], 1, 'Sua Nota G descreveu um procedimento para os números de Bernoulli.'),
      q('Qual ideia Ada antecipou?', ['Máquinas manipulando símbolos', 'Viagem no tempo', 'Energia nuclear', 'Fotografia colorida'], 0, 'Ela percebeu que uma máquina poderia operar sobre símbolos segundo regras.'),
      q('Que objeto inspirou a comparação de Ada sobre padrões?', ['Tear de Jacquard', 'Bússola', 'Luneta', 'Prensa móvel'], 0, 'Ada comparou padrões algébricos aos padrões tecidos por um tear Jacquard.'),
      q('Qual parte da Máquina Analítica guardaria dados e resultados?', ['O armazém', 'A caldeira', 'O telescópio', 'A prensa'], 0, 'Babbage chamava de “store” a unidade de memória planejada para a máquina.'),
    ],
  },
  {
    id: 'corpo-humano', title: 'Mistérios do corpo humano', category: 'Ciência', difficulty: 'Médio', minutes: 7, xp: 160,
    questions: [
      q('A penicilina é classificada como quê?', ['Antibiótico', 'Vitamina', 'Hormônio', 'Mineral'], 0, 'A penicilina é um antibiótico; Hodgkin determinou sua estrutura molecular.'),
      q('A vitamina B12 está relacionada principalmente a quê?', ['Formação de células sanguíneas e sistema nervoso', 'Cor dos olhos', 'Audição mecânica', 'Crescimento das unhas apenas'], 0, 'A B12 participa da formação das células do sangue e do funcionamento neurológico.'),
      q('Qual abordagem Nise da Silveira priorizou?', ['Cuidado, arte e terapia ocupacional', 'Lobotomia rotineira', 'Isolamento permanente', 'Punição comportamental'], 0, 'Nise se opôs a práticas agressivas e criou oficinas expressivas e terapêuticas.'),
      q('A artemisinina combate qual doença?', ['Malária', 'Sarampo', 'Diabetes', 'Escorbuto'], 0, 'A artemisinina é base de terapias combinadas contra a malária.'),
    ],
  },
  {
    id: 'civilizacoes', title: 'Grandes civilizações', category: 'História', difficulty: 'Médio', minutes: 8, xp: 180,
    questions: [
      q('Em qual cidade Marie Curie nasceu?', ['Varsóvia', 'Paris', 'Londres', 'Praga'], 0, 'Marie nasceu em Varsóvia, então parte do Império Russo e hoje capital da Polônia.'),
      q('Tu Youyou pesquisou textos médicos tradicionais de qual país?', ['China', 'Egito', 'Índia', 'México'], 0, 'Ela examinou fontes médicas chinesas em busca de pistas contra a malária.'),
      q('Bertha Lutz estudou ciências naturais em qual cidade?', ['Paris', 'Nova York', 'Roma', 'Lisboa'], 0, 'Bertha formou-se na Sorbonne, em Paris.'),
      q('Chien-Shiung Wu nasceu em qual país?', ['China', 'Japão', 'Coreia', 'Estados Unidos'], 0, 'Wu nasceu na China e depois construiu sua carreira nos Estados Unidos.'),
    ],
  },
  {
    id: 'inteligencia-artificial', title: 'Inteligência artificial', category: 'Tecnologia', difficulty: 'Difícil', minutes: 10, xp: 250,
    questions: [
      q('O que é um algoritmo?', ['Uma sequência de instruções', 'Um tipo de metal', 'Uma rede elétrica', 'Um sensor óptico'], 0, 'Algoritmos organizam passos para resolver problemas ou executar tarefas.'),
      q('Qual trabalho histórico é associado à ideia de programação?', ['Notas de Ada Lovelace', 'Fotografia 51', 'Experimento de Wu', 'Curvas de Rubin'], 0, 'As notas de Ada descrevem operações que a Máquina Analítica poderia executar.'),
      q('Modelos de IA aprendem padrões principalmente a partir de quê?', ['Dados', 'Combustível', 'Gravidade', 'Vácuo'], 0, 'Dados de treinamento permitem ajustar parâmetros para reconhecer ou gerar padrões.'),
      q('Qual cuidado é essencial ao usar IA?', ['Avaliar vieses e fontes', 'Aceitar toda saída', 'Remover supervisão humana', 'Ocultar limitações'], 0, 'Sistemas de IA podem reproduzir vieses e produzir erros; avaliação crítica é indispensável.'),
    ],
  },
  {
    id: 'matematica-cotidiano', title: 'Matemática do cotidiano', category: 'Matemática', difficulty: 'Fácil', minutes: 5, xp: 120,
    questions: [
      q('Uma camiseta de R$ 80 está com 25% de desconto. Qual é o preço final?', ['R$ 20', 'R$ 55', 'R$ 60', 'R$ 75'], 2, '25% é um quarto. Um quarto de R$ 80 são R$ 20, e R$ 80 menos R$ 20 são R$ 60.'),
      q('Uma receita para quatro pessoas usa duas xícaras de farinha. Quantas xícaras são necessárias para seis pessoas?', ['Três', 'Duas', 'Quatro', 'Seis'], 0, 'A receita usa meia xícara por pessoa. Para seis pessoas, são seis metades, ou três xícaras.'),
      q('O ônibus sai às 14h45 e chega às 16h10. Quanto dura a viagem?', ['1h15', '1h35', '2h25', '1h25'], 3, 'Das 14h45 às 15h45 passa uma hora. Depois, são mais 25 minutos até 16h10.'),
      q('Um jardim retangular mede 4 m por 7 m. Qual é a sua área?', ['22 m²', '28 m²', '11 m²', '14 m²'], 1, 'A área do retângulo é a base vezes a altura. Quatro vezes sete resulta em 28 metros quadrados.'),
    ],
  },
  {
    id: 'leitura-e-escrita', title: 'Leitura e escrita', category: 'Língua Portuguesa', difficulty: 'Fácil', minutes: 5, xp: 120,
    questions: [
      q('Em “Estudou bastante, mas ficou nervoso”, que relação a palavra “mas” indica?', ['Causa', 'Contraste', 'Conclusão', 'Tempo'], 1, '“Mas” marca um contraste entre a preparação e o nervosismo sentido apesar dela.'),
      q('Em qual frase há uma metáfora?', ['A rua está molhada.', 'O carro parou cedo.', 'A vida é uma viagem.', 'Ela voltou para casa.'], 2, 'A frase aproxima a vida de uma viagem em sentido figurado, sem usar uma expressão como “é como”.'),
      q('Na frase “Lia abriu o livro porque queria conferir um dado”, por que Lia abriu o livro?', ['Para conferir um dado', 'Para guardar um bilhete', 'Porque estava atrasada', 'Porque terminou a tarefa'], 0, 'O trecho depois de “porque” explica a causa da ação de abrir o livro.'),
      q('Qual frase expressa uma opinião?', ['A sessão começa às 19h.', 'A peça tem dois atos.', 'O ingresso custa R$ 10.', 'A peça é emocionante.'], 3, 'O adjetivo “emocionante” expressa uma avaliação que pode variar de pessoa para pessoa.'),
    ],
  },
];

export const getChallenge = (id?: string | null) => challenges.find((challenge) => challenge.id === id) ?? challenges[0];
