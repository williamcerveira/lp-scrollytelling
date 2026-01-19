export interface StorySection {
  title: string;
  subtitle: string;
}

export interface BrandDetails {
  highlight: string;
  ingredients: string;
  preservation: string;
}

export interface BrandStory {
  id: string;
  title: string;
  subtitle: string;
  themeColor: string;
  storyImages: [string, string, string, string];
  sections: [StorySection, StorySection, StorySection, StorySection];
  details: BrandDetails;
}

export const brandStory: BrandStory = {
  id: "doce-encanto",
  title: "Nossa Essência",
  subtitle: "A arte de transformar ingredientes em memórias.",
  themeColor: "#f2efe9",
  storyImages: [
    "/images/story/1-ingredients.jpg",
    "/images/story/2-process.jpg",
    "/images/story/3-variety.jpg",
    "/images/story/4-celebration.jpg"
  ],
  sections: [
    { 
      title: "Origens Nobres.", 
      subtitle: "Selecionamos apenas os melhores ingredientes: cacau de qualidade, manteiga pura e ovos frescos." 
    },
    { 
      title: "Mãos que Criam.", 
      subtitle: "Cada doce é feito à mão, com técnica apurada e o carinho de quem ama o que faz." 
    },
    { 
      title: "Uma Mesa de Sabores.", 
      subtitle: "Bolos, doces finos e brownies: variedade para celebrar todos os momentos." 
    },
    { 
      title: "Celebrar é Viver.", 
      subtitle: "Embalamos amor em cada caixa, para que sua festa seja inesquecível." 
    }
  ],
  details: {
    highlight: "Confeitaria Artesanal de Excelência",
    ingredients: "Utilizamos chocolates nobres, frutas frescas selecionadas, leite condensado de primeira linha e manteiga extra sem sal.",
    preservation: "Nossos produtos possuem validade de 3 a 7 dias dependendo do item. Consulte instruções específicas ao fazer seu pedido."
  }
};
