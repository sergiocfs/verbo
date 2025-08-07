// Mock data - lista de palavras em português para o jogo de forca
export const mockWords = [
  // Animais
  'CACHORRO',
  'GATO',
  'ELEFANTE',
  'GIRAFA',
  'LEAO',
  'TIGRE',
  'ZEBRA',
  'MACACO',
  'PANDA',
  'URSO',
  
  // Frutas
  'BANANA',
  'MACA',
  'LARANJA',
  'UVA',
  'MORANGO',
  'ABACAXI',
  'MANGA',
  'PERA',
  'LIMAO',
  'MELANCIA',
  
  // Objetos do cotidiano
  'MESA',
  'CADEIRA',
  'COMPUTADOR',
  'TELEFONE',
  'LIVRO',
  'CANETA',
  'RELOGIO',
  'ESPELHO',
  'JANELA',
  'PORTA',
  
  // Cores
  'VERMELHO',
  'AZUL',
  'VERDE',
  'AMARELO',
  'ROXO',
  'ROSA',
  'PRETO',
  'BRANCO',
  'CINZA',
  'MARROM',
  
  // Profissões
  'MEDICO',
  'PROFESSOR',
  'ENGENHEIRO',
  'ADVOGADO',
  'DENTISTA',
  'ENFERMEIRO',
  'POLICIAL',
  'BOMBEIRO',
  'COZINHEIRO',
  'ARTISTA',
  
  // Países/Cidades
  'BRASIL',
  'PORTUGAL',
  'ESPANHA',
  'ITALIA',
  'FRANCA',
  'ALEMANHA',
  'ARGENTINA',
  'CHILE',
  'MEXICO',
  'CANADA',
  
  // Natureza
  'MONTANHA',
  'RIO',
  'OCEANO',
  'FLORESTA',
  'DESERTO',
  'PRAIA',
  'VULCAO',
  'CACHOEIRA',
  'LAGO',
  'CAMPO',
  
  // Esportes
  'FUTEBOL',
  'BASQUETE',
  'VOLEI',
  'NATACAO',
  'TENIS',
  'CORRIDA',
  'CICLISMO',
  'BOXE',
  'JUDO',
  'SURFE',
  
  // Comidas
  'PIZZA',
  'HAMBURGUER',
  'MACARRAO',
  'ARROZ',
  'FEIJAO',
  'CARNE',
  'PEIXE',
  'SALADA',
  'SOPA',
  'SANDUICHE',
  
  // Palavras diversas
  'AMIGO',
  'FAMILIA',
  'TRABALHO',
  'ESCOLA',
  'MUSICA',
  'FILME',
  'VIAGEM',
  'FESTA',
  'PRESENTE',
  'SONHO'
];

// Função para obter palavra aleatória (será substituída pela API do backend)
export const getRandomWord = () => {
  return mockWords[Math.floor(Math.random() * mockWords.length)];
};