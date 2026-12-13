export type Scientist = {
  id: string;
  name: string;
  life: string;
  region: string;
  area: string;
  period: 'Século XIX' | 'Século XX' | 'Séculos XX–XXI';
  short: string;
  biography: string;
  contributions: string[];
  works: string[];
  historicalContext: string;
  obstacles: string;
  impact: string;
  legacy: string;
  timeline: { year: string; event: string }[];
  curiosities: string[];
  sources: { label: string; url: string }[];
  image: string;
  imageSource: string;
  imageLicense: string;
  imageCredit: string;
  alt: string;
  tags: string[];
  related: string[];
  tone: 'green' | 'red' | 'blue' | 'orange' | 'sky';
};

export const scientists: Scientist[] = [
  {
    id: 'marie-curie', name: 'Marie Curie', life: '1867–1934', region: 'Polônia / França', area: 'Física e Química', period: 'Século XIX',
    short: 'Pioneira no estudo da radioatividade e primeira pessoa a receber dois Prêmios Nobel.',
    biography: 'Nascida Maria Skłodowska em Varsóvia, mudou-se para Paris em 1891 para estudar na Sorbonne. Com Pierre Curie, investigou fenômenos de radiação e construiu uma carreira científica que atravessou a física, a química e a medicina.',
    contributions: ['Investigação quantitativa da radioatividade.', 'Descoberta do polônio e do rádio com Pierre Curie.', 'Organização de unidades móveis de raios X durante a Primeira Guerra Mundial.'],
    works: ['Pesquisas sobre substâncias radioativas', 'Isolamento do rádio', 'Aplicações médicas dos raios X'],
    historicalContext: 'Trabalhou quando universidades e academias ainda restringiam severamente a participação de mulheres.',
    obstacles: 'Enfrentou barreiras de gênero, xenofobia e condições laboratoriais perigosas antes que os riscos da radiação fossem compreendidos.',
    impact: 'Seu trabalho ajudou a estabelecer a física nuclear e ampliou aplicações médicas da radiação.',
    legacy: 'Foi a primeira mulher laureada com o Nobel e a primeira pessoa a receber Nobéis em duas áreas científicas distintas.',
    timeline: [{ year: '1891', event: 'Inicia os estudos em Paris.' }, { year: '1898', event: 'Anuncia o polônio e o rádio.' }, { year: '1903', event: 'Recebe o Nobel de Física.' }, { year: '1911', event: 'Recebe o Nobel de Química.' }],
    curiosities: ['Batizou o polônio em homenagem à Polônia.', 'Criou equipes radiológicas móveis conhecidas como “petites Curies”.'],
    sources: [{ label: 'Nobel Prize — Marie Curie', url: 'https://www.nobelprize.org/prizes/physics/1903/marie-curie/facts/' }],
    image: '/scientists/marie-curie.webp', imageSource: 'https://commons.wikimedia.org/wiki/File:Marie_Curie_c._1920s.jpg', imageLicense: 'Domínio público',
    imageCredit: 'Henri Manuel, década de 1920', alt: 'Retrato em preto e branco de Marie Curie olhando para a câmera.', tags: ['Radioatividade', 'Nobel', 'Física', 'Química'], related: ['dorothy-hodgkin', 'chien-shiung-wu'], tone: 'green',
  },
  {
    id: 'ada-lovelace', name: 'Ada Lovelace', life: '1815–1852', region: 'Reino Unido', area: 'Matemática e Computação', period: 'Século XIX',
    short: 'Escreveu notas visionárias sobre a Máquina Analítica de Charles Babbage.',
    biography: 'Augusta Ada King, condessa de Lovelace, recebeu formação matemática incomum para uma mulher de sua época. Em 1843, traduziu um artigo sobre a Máquina Analítica e acrescentou notas muito mais extensas que o texto original.',
    contributions: ['Descrição de um procedimento para calcular números de Bernoulli.', 'Percepção de que máquinas poderiam manipular símbolos, e não apenas números.', 'Divulgação do potencial geral da Máquina Analítica.'],
    works: ['Notas sobre a Máquina Analítica', 'Algoritmo para números de Bernoulli'],
    historicalContext: 'A computação programável existia apenas como projeto mecânico, décadas antes dos computadores eletrônicos.',
    obstacles: 'Teve acesso limitado a instituições científicas e precisou estudar por tutoria privada.',
    impact: 'Suas notas anteciparam ideias centrais da programação e da computação de propósito geral.',
    legacy: 'É lembrada como uma das primeiras pessoas a publicar um algoritmo destinado a ser executado por uma máquina.',
    timeline: [{ year: '1833', event: 'Conhece Charles Babbage.' }, { year: '1843', event: 'Publica a tradução e suas notas sobre a Máquina Analítica.' }],
    curiosities: ['Comparou a máquina a um tear capaz de tecer padrões algébricos.', 'A linguagem Ada recebeu seu nome.'],
    sources: [{ label: 'Computer History Museum — Ada Lovelace', url: 'https://www.computerhistory.org/babbage/adalovelace' }],
    image: '/scientists/ada-lovelace.webp', imageSource: 'https://commons.wikimedia.org/wiki/File:Ada_Lovelace_daguerreotype_by_Antoine_Claudet_1843_-_cropped.png', imageLicense: 'Domínio público',
    imageCredit: 'Antoine Claudet, 1843', alt: 'Daguerreótipo em preto e branco de Ada Lovelace em traje vitoriano.', tags: ['Computação', 'Matemática', 'Algoritmos'], related: ['katherine-johnson', 'vera-rubin'], tone: 'blue',
  },
  {
    id: 'katherine-johnson', name: 'Katherine Johnson', life: '1918–2020', region: 'Estados Unidos', area: 'Matemática e Astronáutica', period: 'Século XX',
    short: 'Calculou trajetórias decisivas para os primeiros voos espaciais tripulados dos Estados Unidos.',
    biography: 'Formou-se com distinção em 1937. Em 1953, começou a trabalhar em Langley no NACA, antecessor da NASA, onde permaneceu até 1986. Tornou-se referência em geometria analítica e mecânica orbital.',
    contributions: ['Trajetória do voo Freedom 7 de Alan Shepard.', 'Verificação dos cálculos orbitais da missão de John Glenn.', 'Cálculos para o encontro orbital das missões Apollo.'],
    works: ['Determination of Azimuth Angle at Burnout', 'Relatórios técnicos de mecânica orbital'],
    historicalContext: 'Atuou durante a segregação racial nos Estados Unidos e no início da corrida espacial.',
    obstacles: 'Enfrentou segregação e exclusão de mulheres das reuniões técnicas, insistindo em participar e assinar trabalhos.',
    impact: 'Seus cálculos contribuíram para missões tripuladas, o programa Apollo, o ônibus espacial e satélites de observação da Terra.',
    legacy: 'Tornou-se símbolo de excelência matemática, igualdade racial e presença feminina em STEM.',
    timeline: [{ year: '1953', event: 'Ingressa no NACA.' }, { year: '1961', event: 'Calcula a trajetória de Alan Shepard.' }, { year: '1962', event: 'Verifica os cálculos da órbita de John Glenn.' }, { year: '2015', event: 'Recebe a Medalha Presidencial da Liberdade.' }],
    curiosities: ['Concluiu o ensino médio aos 14 anos.', 'Foi coautora de 26 relatórios de pesquisa.'],
    sources: [{ label: 'NASA — Katherine Johnson Biography', url: 'https://www.nasa.gov/centers-and-facilities/langley/katherine-johnson-biography/' }],
    image: '/scientists/katherine-johnson.webp', imageSource: 'https://commons.wikimedia.org/wiki/File:Katherine_Johnson_1983.jpg', imageLicense: 'Domínio público',
    imageCredit: 'NASA, 1983', alt: 'Retrato em preto e branco de Katherine Johnson usando óculos.', tags: ['NASA', 'Matemática', 'Espaço'], related: ['ada-lovelace', 'vera-rubin'], tone: 'orange',
  },
  {
    id: 'rosalind-franklin', name: 'Rosalind Franklin', life: '1920–1958', region: 'Reino Unido', area: 'Biofísica e Cristalografia', period: 'Século XX',
    short: 'Produziu imagens de difração de raios X essenciais para compreender a estrutura do DNA.',
    biography: 'Química e cristalógrafa formada em Cambridge, aplicou difração de raios X ao estudo do carvão, do DNA e de vírus. No King’s College London, trabalhou com Raymond Gosling na célebre Fotografia 51.',
    contributions: ['Dados precisos sobre as formas A e B do DNA.', 'Fotografia 51, evidência da estrutura helicoidal.', 'Pesquisas fundadoras em virologia estrutural.'],
    works: ['Fotografia 51', 'Estudos sobre DNA, carvão e vírus'],
    historicalContext: 'A biologia molecular estava se consolidando e o reconhecimento científico das mulheres era desigual.',
    obstacles: 'Sua contribuição ao modelo do DNA não recebeu reconhecimento proporcional durante sua vida; dados foram compartilhados sem seu conhecimento.',
    impact: 'Seus resultados experimentais foram fundamentais para o modelo da dupla hélice e para a biologia estrutural.',
    legacy: 'É reconhecida como uma das figuras centrais na descoberta da estrutura do DNA.',
    timeline: [{ year: '1951', event: 'Inicia o trabalho no King’s College London.' }, { year: '1952', event: 'Produz a Fotografia 51 com Raymond Gosling.' }, { year: '1953', event: 'Passa a pesquisar vírus no Birkbeck College.' }],
    curiosities: ['A Fotografia 51 exigiu 62 horas de exposição aos raios X.', 'Seus estudos posteriores ajudaram a fundar a virologia estrutural.'],
    sources: [{ label: 'King’s College London — Rosalind Franklin', url: 'https://www.kcl.ac.uk/people/rosalind-franklin' }],
    image: '/scientists/rosalind-franklin.webp', imageSource: 'https://commons.wikimedia.org/wiki/File:Rosalind_Franklin_CC-BY-SA.png', imageLicense: 'CC BY-SA 4.0',
    imageCredit: 'Rori!, 2017', alt: 'Ilustração em preto e branco de Rosalind Franklin com jaleco e colar.', tags: ['DNA', 'Raios X', 'Biofísica'], related: ['dorothy-hodgkin', 'marie-curie'], tone: 'sky',
  },
  {
    id: 'chien-shiung-wu', name: 'Chien-Shiung Wu', life: '1912–1997', region: 'China / Estados Unidos', area: 'Física Experimental', period: 'Século XX',
    short: 'Conduziu o experimento que demonstrou a violação da paridade nas interações fracas.',
    biography: 'Física sino-americana formada na China e doutora por Berkeley, trabalhou em física nuclear e no Projeto Manhattan antes de se tornar professora em Columbia.',
    contributions: ['Concepção e realização do experimento com cobalto-60.', 'Demonstração da não conservação da paridade no decaimento beta.', 'Pesquisas de alta precisão em radioatividade beta.'],
    works: ['Experimental Test of Parity Conservation in Beta Decay'],
    historicalContext: 'A física de partículas questionava simetrias consideradas universais após a Segunda Guerra Mundial.',
    obstacles: 'Enfrentou preconceito racial e de gênero e não compartilhou o Nobel de 1957 concedido aos teóricos Lee e Yang.',
    impact: 'Seu experimento mudou a compreensão das simetrias fundamentais da natureza.',
    legacy: 'É considerada uma das mais importantes físicas experimentais do século XX.',
    timeline: [{ year: '1940', event: 'Conclui o doutorado em Berkeley.' }, { year: '1944', event: 'Integra o Projeto Manhattan.' }, { year: '1956–57', event: 'Realiza o experimento da paridade.' }],
    curiosities: ['O experimento operou próximo do zero absoluto.', 'Foi a primeira mulher presidente da American Physical Society.'],
    sources: [{ label: 'Smithsonian — Chien-Shiung Wu', url: 'https://invention.si.edu/invention-stories/diverse-voices-chien-shiung-wu-chinese-marie-curie' }],
    image: '/scientists/chien-shiung-wu.webp', imageSource: 'https://commons.wikimedia.org/wiki/File:Chien-Shiung_Wu_(1912-1997)_in_1958.jpg', imageLicense: 'Sem restrições conhecidas',
    imageCredit: 'Smithsonian Institution, 1958', alt: 'Chien-Shiung Wu em pé diante de um quadro, cercada por colegas cientistas.', tags: ['Paridade', 'Física nuclear', 'Decaimento beta'], related: ['marie-curie', 'vera-rubin'], tone: 'red',
  },
  {
    id: 'tu-youyou', name: 'Tu Youyou', life: '1930–', region: 'China', area: 'Farmacologia', period: 'Séculos XX–XXI',
    short: 'Descobriu a artemisinina, base de terapias que transformaram o tratamento da malária.',
    biography: 'Farmacologista chinesa formada em Pequim, liderou pesquisas que combinaram textos médicos tradicionais e experimentação moderna para encontrar novos antimaláricos.',
    contributions: ['Extração da artemisinina da Artemisia annua.', 'Desenvolvimento de uma nova terapia contra a malária.', 'Integração crítica entre conhecimento tradicional e método experimental.'],
    works: ['Pesquisa sobre qinghao e artemisinina'],
    historicalContext: 'A pesquisa ocorreu durante um esforço nacional chinês para enfrentar a resistência aos antimaláricos existentes.',
    obstacles: 'Trabalhou com recursos limitados e inicialmente publicou parte dos resultados de forma anônima e coletiva.',
    impact: 'Terapias baseadas em artemisinina salvaram milhões de vidas e seguem essenciais contra a malária.',
    legacy: 'Recebeu o Nobel de Medicina de 2015 por uma descoberta de impacto global.',
    timeline: [{ year: '1969', event: 'Assume a liderança de uma equipe antimalárica.' }, { year: '1972', event: 'Obtém extrato eficaz de artemisinina.' }, { year: '2015', event: 'Recebe o Nobel de Medicina.' }],
    curiosities: ['Buscou pistas em receitas médicas chinesas antigas.', 'Voluntariou-se em testes iniciais de segurança.'],
    sources: [{ label: 'Nobel Prize — Tu Youyou', url: 'https://www.nobelprize.org/prizes/medicine/2015/tu/facts/' }],
    image: '/scientists/tu-youyou.webp', imageSource: 'https://commons.wikimedia.org/wiki/File:Tu_Youyou_5012-1-2015.jpg', imageLicense: 'CC BY-SA 4.0',
    imageCredit: 'Bengt Nyman, 2015', alt: 'Retrato colorido de Tu Youyou usando óculos e um lenço amarelo.', tags: ['Malária', 'Artemisinina', 'Medicina'], related: ['dorothy-hodgkin', 'nise-da-silveira'], tone: 'green',
  },
  {
    id: 'dorothy-hodgkin', name: 'Dorothy Hodgkin', life: '1910–1994', region: 'Reino Unido', area: 'Química e Cristalografia', period: 'Século XX',
    short: 'Determinou estruturas de moléculas bioquímicas complexas por difração de raios X.',
    biography: 'Química britânica formada em Oxford e doutora por Cambridge, desenvolveu a cristalografia de raios X aplicada a moléculas de grande importância biológica.',
    contributions: ['Estrutura da penicilina.', 'Estrutura da vitamina B12.', 'Estrutura tridimensional da insulina.'],
    works: ['Mapas cristalográficos da penicilina, vitamina B12 e insulina'],
    historicalContext: 'Os métodos cristalográficos e a computação científica avançavam rapidamente em meados do século XX.',
    obstacles: 'Teve dificuldade para obter emprego por ser mulher e trabalhou durante décadas com artrite reumatoide.',
    impact: 'Suas estruturas moleculares permitiram compreender e produzir substâncias fundamentais à medicina.',
    legacy: 'Recebeu o Nobel de Química de 1964 por determinar estruturas de importantes substâncias bioquímicas.',
    timeline: [{ year: '1934', event: 'Retorna a Oxford e monta seu laboratório.' }, { year: '1946', event: 'Determina a estrutura da penicilina.' }, { year: '1956', event: 'Resolve a estrutura da vitamina B12.' }, { year: '1964', event: 'Recebe o Nobel de Química.' }],
    curiosities: ['Foi professora de Margaret Thatcher em Oxford.', 'A estrutura da insulina levou mais de três décadas de trabalho.'],
    sources: [{ label: 'Nobel Prize — Dorothy Hodgkin', url: 'https://www.nobelprize.org/prizes/chemistry/1964/hodgkin/facts/' }],
    image: '/scientists/dorothy-hodgkin.webp', imageSource: 'https://commons.wikimedia.org/wiki/File:Dorothy_Hodgkin_im_Talar.jpg', imageLicense: 'CC BY-SA 2.5',
    imageCredit: 'University of Bristol', alt: 'Dorothy Hodgkin usando beca e capelo acadêmicos.', tags: ['Cristalografia', 'Penicilina', 'Insulina'], related: ['rosalind-franklin', 'tu-youyou'], tone: 'orange',
  },
  {
    id: 'jane-goodall', name: 'Jane Goodall', life: '1934–2025', region: 'Reino Unido / Tanzânia', area: 'Etologia e Conservação', period: 'Séculos XX–XXI',
    short: 'Transformou o estudo do comportamento dos chimpanzés e a relação entre ciência e conservação.',
    biography: 'Etóloga britânica que iniciou em 1960 um estudo de chimpanzés selvagens em Gombe, Tanzânia. Sua observação paciente revelou comportamentos complexos e individuais.',
    contributions: ['Observação de chimpanzés fabricando e usando ferramentas.', 'Descrição de vínculos sociais, caça e consumo de carne.', 'Integração entre pesquisa, conservação e comunidades locais.'],
    works: ['Estudo de longo prazo dos chimpanzés de Gombe', 'Instituto Jane Goodall', 'Roots & Shoots'],
    historicalContext: 'A primatologia de campo ainda era jovem e métodos mais imersivos eram vistos com desconfiança.',
    obstacles: 'Chegou a Gombe sem graduação e teve seus métodos, inclusive nomear animais, criticados pela academia.',
    impact: 'Redefiniu a fronteira comportamental entre humanos e outros animais.',
    legacy: 'O estudo de Gombe tornou-se a pesquisa contínua mais longa sobre chimpanzés selvagens.',
    timeline: [{ year: '1960', event: 'Inicia a pesquisa em Gombe.' }, { year: '1966', event: 'Conclui o doutorado em Cambridge.' }, { year: '1977', event: 'Funda o Instituto Jane Goodall.' }],
    curiosities: ['Foi admitida no doutorado sem graduação prévia.', 'Popularizou uma ciência que reconhece indivíduos e personalidades animais.'],
    sources: [{ label: 'Jane Goodall Institute — Jane’s Story', url: 'https://janegoodall.org/jane-goodalls-story/' }],
    image: '/scientists/jane-goodall.webp', imageSource: 'https://commons.wikimedia.org/wiki/File:Jane_Goodall_2010_(cropped).jpg', imageLicense: 'CC BY-SA 4.0',
    imageCredit: 'Nicolas Richoffer, 2010', alt: 'Retrato colorido aproximado de Jane Goodall sorrindo.', tags: ['Chimpanzés', 'Etologia', 'Conservação'], related: ['bertha-lutz', 'johanna-dobereiner'], tone: 'blue',
  },
  {
    id: 'vera-rubin', name: 'Vera Rubin', life: '1928–2016', region: 'Estados Unidos', area: 'Astronomia', period: 'Século XX',
    short: 'Reuniu evidências observacionais decisivas para a existência da matéria escura.',
    biography: 'Astrônoma norte-americana que estudou os movimentos das estrelas em galáxias espirais. Trabalhando com Kent Ford, mediu curvas de rotação que contrariavam a distribuição de massa visível.',
    contributions: ['Medições de curvas de rotação galáctica.', 'Evidências robustas para matéria não luminosa.', 'Defesa ativa da participação de mulheres na astronomia.'],
    works: ['Estudos da rotação da galáxia de Andrômeda e dezenas de outras galáxias'],
    historicalContext: 'A matéria escura era uma hipótese marginal quando Rubin iniciou suas observações sistemáticas.',
    obstacles: 'Enfrentou recusas acadêmicas e restrições de acesso a observatórios por ser mulher.',
    impact: 'Seus dados mudaram a cosmologia moderna e a compreensão da composição do Universo.',
    legacy: 'O Observatório Vera C. Rubin leva seu nome e amplia a busca por fenômenos cósmicos.',
    timeline: [{ year: '1965', event: 'Torna-se a primeira cientista da equipe do DTM Carnegie.' }, { year: '1970', event: 'Publica resultados sobre a curva de rotação de Andrômeda.' }, { year: '1993', event: 'Recebe a Medalha Nacional de Ciência dos EUA.' }],
    curiosities: ['A primeira faculdade a que se candidatou desencorajava mulheres na astronomia.', 'Defendeu acesso igualitário ao Observatório Palomar.'],
    sources: [{ label: 'Carnegie Science — Vera Rubin', url: 'https://carnegiescience.edu/news/remembering-vera' }],
    image: '/scientists/vera-rubin.webp', imageSource: 'https://commons.wikimedia.org/wiki/File:Vera_Rubin.jpg', imageLicense: 'Domínio público',
    imageCredit: 'NASA, 2009', alt: 'Retrato colorido de Vera Rubin sorrindo ao ar livre.', tags: ['Matéria escura', 'Galáxias', 'Astronomia'], related: ['katherine-johnson', 'chien-shiung-wu'], tone: 'red',
  },
  {
    id: 'bertha-lutz', name: 'Bertha Lutz', life: '1894–1976', region: 'Brasil', area: 'Zoologia e Botânica', period: 'Século XX',
    short: 'Naturalista, especialista em anfíbios e liderança decisiva pelos direitos das mulheres no Brasil.',
    biography: 'Nascida em São Paulo e formada em ciências naturais na Sorbonne, ingressou no Museu Nacional por concurso em 1919. Desenvolveu pesquisas em botânica e zoologia, com destaque para anfíbios.',
    contributions: ['Pesquisa e descrição de espécies de anfíbios.', 'Atuação científica no Museu Nacional.', 'Liderança pelo voto e pela igualdade jurídica das mulheres.'],
    works: ['Coleções e estudos herpetológicos do Museu Nacional', 'Federação Brasileira pelo Progresso Feminino'],
    historicalContext: 'Construiu sua carreira quando o serviço público e a política brasileira limitavam a presença feminina.',
    obstacles: 'Precisou de autorização especial para concorrer a um cargo público e enfrentou exclusão política de gênero.',
    impact: 'Articulou ciência, educação e direitos civis, deixando contribuição relevante à herpetologia brasileira.',
    legacy: 'É referência tanto na história científica quanto na conquista de direitos políticos das brasileiras.',
    timeline: [{ year: '1918', event: 'Conclui ciências naturais em Paris.' }, { year: '1919', event: 'Ingressa no Museu Nacional.' }, { year: '1922', event: 'Funda a Federação Brasileira pelo Progresso Feminino.' }, { year: '1936', event: 'Assume mandato de deputada federal.' }],
    curiosities: ['Participou da Conferência de São Francisco de 1945.', 'Desenvolveu pesquisas sobre mais de 80 espécies de anfíbios.'],
    sources: [{ label: 'Fiocruz — Bertha Lutz', url: 'https://www.ioc.fiocruz.br/node/4725' }],
    image: '/scientists/bertha-lutz.webp', imageSource: 'https://commons.wikimedia.org/wiki/File:Bertha_Lutz_1925.jpg', imageLicense: 'Domínio público',
    imageCredit: 'National Photo Company / Library of Congress; restauro de Adam Cuerden, 1925', alt: 'Retrato em preto e branco de Bertha Lutz sentada em uma cadeira.', tags: ['Brasil', 'Anfíbios', 'Direitos das mulheres'], related: ['jane-goodall', 'johanna-dobereiner'], tone: 'green',
  },
  {
    id: 'nise-da-silveira', name: 'Nise da Silveira', life: '1905–1999', region: 'Brasil', area: 'Psiquiatria', period: 'Século XX',
    short: 'Reformulou práticas psiquiátricas por meio da terapia ocupacional, da arte e do cuidado humanizado.',
    biography: 'Médica alagoana e única mulher de sua turma na Faculdade de Medicina da Bahia. No Centro Psiquiátrico Nacional, rejeitou tratamentos agressivos e criou alternativas baseadas em expressão e vínculo.',
    contributions: ['Criação da Seção de Terapêutica Ocupacional.', 'Fundação do Museu de Imagens do Inconsciente.', 'Uso pioneiro de animais como co-terapeutas.'],
    works: ['Museu de Imagens do Inconsciente', 'Casa das Palmeiras'],
    historicalContext: 'Atuou quando eletrochoque, isolamento e lobotomia eram comuns em hospitais psiquiátricos.',
    obstacles: 'Foi presa durante a ditadura Vargas e mais tarde enfrentou forte resistência institucional às suas propostas clínicas.',
    impact: 'Promoveu uma psiquiatria centrada na pessoa e preservou um acervo singular de produção artística de pacientes.',
    legacy: 'Seu trabalho influenciou a reforma psiquiátrica, a arteterapia e abordagens humanizadas de saúde mental.',
    timeline: [{ year: '1926', event: 'Forma-se em medicina.' }, { year: '1944', event: 'Retorna ao serviço público após a anistia.' }, { year: '1952', event: 'Funda o Museu de Imagens do Inconsciente.' }, { year: '1956', event: 'Cria a Casa das Palmeiras.' }],
    curiosities: ['Seu arquivo pessoal integra o programa Memória do Mundo da UNESCO.', 'Chamava os animais usados na terapia de co-terapeutas.'],
    sources: [{ label: 'Museu de Imagens do Inconsciente — Nise da Silveira', url: 'https://museuimagensdoinconsciente.org.br/nise-da-silveira/' }],
    image: '/scientists/nise-da-silveira.webp', imageSource: 'https://commons.wikimedia.org/wiki/File:Nise_da_Silveira.tif', imageLicense: 'Domínio público',
    imageCredit: 'Arquivo Nacional do Brasil, autoria não identificada', alt: 'Nise da Silveira trabalhando em uma mesa, usando óculos escuros.', tags: ['Brasil', 'Saúde mental', 'Arte'], related: ['tu-youyou', 'bertha-lutz'], tone: 'orange',
  },
  {
    id: 'johanna-dobereiner', name: 'Johanna Döbereiner', life: '1924–2000', region: 'Tchecoslováquia / Brasil', area: 'Agronomia e Microbiologia', period: 'Século XX',
    short: 'Demonstrou o potencial agrícola da fixação biológica de nitrogênio em plantas tropicais.',
    biography: 'Agrônoma nascida na atual República Tcheca e naturalizada brasileira, iniciou sua carreira no Brasil em 1951. Dedicou-se à microbiologia do solo e à interação entre bactérias e plantas.',
    contributions: ['Pesquisa de bactérias fixadoras de nitrogênio.', 'Base científica para o cultivo de soja com pouco fertilizante nitrogenado.', 'Estudos de associações entre gramíneas e bactérias diazotróficas.'],
    works: ['Programa brasileiro de fixação biológica de nitrogênio', 'Pesquisas com rizóbios e gramíneas tropicais'],
    historicalContext: 'Na agricultura do pós-guerra, fertilizantes minerais eram vistos como solução universal para produtividade.',
    obstacles: 'Defendeu uma hipótese desacreditada por parte da comunidade científica e trabalhou em um campo ainda pouco estruturado no país.',
    impact: 'Suas pesquisas reduziram custos e impactos ambientais da produção de soja no Brasil.',
    legacy: 'É uma das cientistas mais influentes da pesquisa agropecuária brasileira.',
    timeline: [{ year: '1951', event: 'Inicia a carreira de pesquisa no Brasil.' }, { year: '1963–69', event: 'Estrutura o programa de fixação biológica em leguminosas tropicais.' }, { year: '1977', event: 'Descreve o gênero Azospirillum com colaboradores.' }],
    curiosities: ['Foi indicada ao Nobel e integrou a Pontifícia Academia das Ciências.', 'Seu trabalho ajudou a soja a obter nitrogênio por simbiose bacteriana.'],
    sources: [{ label: 'Embrapa — Johanna Döbereiner', url: 'https://www.embrapa.br/en/memoria-embrapa/personagens/johanna-dobereiner' }],
    image: '/scientists/johanna-dobereiner.webp', imageSource: 'https://commons.wikimedia.org/wiki/File:Johanna-D%C3%B6bereiner.jpg', imageLicense: 'CC BY-SA 4.0',
    imageCredit: 'Pontifical Academy of Sciences, autoria não identificada', alt: 'Retrato de Johanna Döbereiner com cabelos claros diante de um fundo branco.', tags: ['Brasil', 'Agricultura', 'Nitrogênio'], related: ['bertha-lutz', 'jane-goodall'], tone: 'sky',
  },
];

export const scientistAreas = [...new Set(scientists.map((scientist) => scientist.area))].sort();
export const scientistRegions = [...new Set(scientists.map((scientist) => scientist.region))].sort();
export const scientistPeriods = [...new Set(scientists.map((scientist) => scientist.period))];

export function filterScientists(filters: { query?: string; area?: string; period?: string; region?: string; order?: string }) {
  const normalized = filters.query?.trim().toLocaleLowerCase('pt-BR') ?? '';
  return scientists
    .filter((scientist) => !normalized || `${scientist.name} ${scientist.area} ${scientist.tags.join(' ')}`.toLocaleLowerCase('pt-BR').includes(normalized))
    .filter((scientist) => !filters.area || filters.area === 'Todas' || scientist.area === filters.area)
    .filter((scientist) => !filters.period || filters.period === 'Todos' || scientist.period === filters.period)
    .filter((scientist) => !filters.region || filters.region === 'Todas' || scientist.region === filters.region)
    .toSorted((a, b) => filters.order === 'recente' ? b.life.localeCompare(a.life) : a.name.localeCompare(b.name, 'pt-BR'));
}
