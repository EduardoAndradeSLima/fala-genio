export type ShortVideo = {
  id: string;
  scientistId: string;
  name: string;
  category: 'Ciência' | 'História' | 'Tecnologia';
  src: string;
  captions: string;
  poster: string;
  tone: 'red' | 'blue' | 'orange';
  description: string;
  hashtags: string;
  audio: string;
  baseLikes: number;
};

export const shortVideos: ShortVideo[] = [
  { id: 'marie-curie', scientistId: 'marie-curie', name: 'Marie Curie', category: 'Ciência', src: '/videos/marie-curie.mp4', captions: '/videos/marie-curie.vtt', poster: '/scientists/marie-curie.webp', tone: 'red', description: 'Como o estudo da radioatividade abriu novos caminhos para a física e a medicina.', hashtags: '#Radioatividade #MulheresNaCiência', audio: 'Sem narração · legendas em português', baseLikes: 1240 },
  { id: 'katherine-johnson', scientistId: 'katherine-johnson', name: 'Katherine Johnson', category: 'História', src: '/videos/katherine-johnson.mp4', captions: '/videos/katherine-johnson.vtt', poster: '/scientists/katherine-johnson.webp', tone: 'blue', description: 'Os cálculos que ajudaram a levar astronautas da Terra à órbita e à Lua.', hashtags: '#NASA #Matemática #Espaço', audio: 'Sem narração · legendas em português', baseLikes: 980 },
  { id: 'ada-lovelace', scientistId: 'ada-lovelace', name: 'Ada Lovelace', category: 'Tecnologia', src: '/videos/ada-lovelace.mp4', captions: '/videos/ada-lovelace.vtt', poster: '/scientists/ada-lovelace.webp', tone: 'orange', description: 'Por que as notas de 1843 ainda fazem parte da história da programação.', hashtags: '#Computação #Algoritmos', audio: 'Sem narração · legendas em português', baseLikes: 1120 },
  { id: 'rosalind-franklin', scientistId: 'rosalind-franklin', name: 'Rosalind Franklin', category: 'Ciência', src: '/videos/rosalind-franklin.mp4', captions: '/videos/rosalind-franklin.vtt', poster: '/scientists/rosalind-franklin.webp', tone: 'blue', description: 'A cristalografia que revelou pistas decisivas sobre a estrutura do DNA.', hashtags: '#DNA #Cristalografia #Biologia', audio: 'Sem narração · legendas em português', baseLikes: 875 },
  { id: 'chien-shiung-wu', scientistId: 'chien-shiung-wu', name: 'Chien-Shiung Wu', category: 'Ciência', src: '/videos/chien-shiung-wu.mp4', captions: '/videos/chien-shiung-wu.vtt', poster: '/scientists/chien-shiung-wu.webp', tone: 'red', description: 'O experimento que transformou a física ao demonstrar a violação da paridade.', hashtags: '#Física #Paridade #ExperimentoWu', audio: 'Sem narração · legendas em português', baseLikes: 760 },
  { id: 'johanna-dobereiner', scientistId: 'johanna-dobereiner', name: 'Johanna Döbereiner', category: 'História', src: '/videos/johanna-dobereiner.mp4', captions: '/videos/johanna-dobereiner.vtt', poster: '/scientists/johanna-dobereiner.webp', tone: 'orange', description: 'A pesquisa brasileira que levou a fixação biológica de nitrogênio para o campo.', hashtags: '#Brasil #Agricultura #Microbiologia', audio: 'Sem narração · legendas em português', baseLikes: 690 },
];
