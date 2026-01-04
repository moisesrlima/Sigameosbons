
export const CHAPOLIN_QUOTES = [
  "Não contavam com minha astúcia!",
  "Sigam-me os bons!",
  "Suspeitei desde o princípio!",
  "Se aproveitam de minha nobreza!",
  "Não priemos cânico!",
  "Calma, calma! Que não se panda o rânico!",
  "Todos os meus movimentos são friamente calculados.",
  "Minhas anteninhas de vinil estão detectando a presença do inimigo!",
  "Silêncio! Silêncio! Vocês podem despertar o sono do grilo!",
  "Digo... digo... tive uma ideia!",
  "Para que você veio? Para nada? Então já pode ir embora!",
  "A vingança nunca é plena, mata a alma e envenena... Ah não, esse é o outro.",
  "Onde está a saída? Pois por aqui não é!",
  "Eu!",
  "Palma, palma, não priemos cânico!",
  "Já dizia o velho e conhecido ditado: Mais vale um pássaro na mão do que... do que... bom, a ideia é essa!",
  "Aproveitam-se de minha extrema bondade!",
  "Era exatamente o que eu ia dizer!",
  "O herói que é mais ágil que uma tartaruga, mais forte que um rato, mais inteligente que um asno... é o Chapolin!",
  "Tomei uma pastilha de nanicolina!"
];

export const CLOSE_ADVICE = [
  "Estamos chegando! Não contavam com minha astúcia!",
  "Suspeitei desde o princípio que era por aqui!",
  "Já consigo sentir o cheiro do perigo... ou é fome?",
  "Falta pouco! Sigam-me os bons!",
  "Estamos quase lá, todos os meus movimentos foram calculados!"
];

export const FAR_ADVICE = [
  "Ainda falta um bocado, não priemos cânico!",
  "O caminho é longo, mas minha nobreza me guia!",
  "Minhas anteninhas de vinil dizem que ainda temos chão pela frente.",
  "Calma, que não se panda o rânico! Vamos chegar lá.",
  "Digo... o destino está um pouco longe, mas eu vou na frente!"
];

export const getRandomQuote = (type: 'general' | 'close' | 'far' = 'general') => {
  let list = CHAPOLIN_QUOTES;
  if (type === 'close') list = [...CLOSE_ADVICE, ...CHAPOLIN_QUOTES];
  if (type === 'far') list = [...FAR_ADVICE, ...CHAPOLIN_QUOTES];
  
  return list[Math.floor(Math.random() * list.length)];
};
