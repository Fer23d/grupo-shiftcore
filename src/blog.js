// Artigos do blog. Cada artigo tem o conteúdo completo nos três idiomas.
// `sections` é uma lista de { heading, paragraphs[] }.
export const posts = [
  {
    slug: 'por-que-o-dxf-vem-serrilhado',
    date: '2026-12-10',
    minutes: 4,
    product: 'VetorCAD',
    pt: {
      title: 'Por que o seu DXF vem serrilhado, e como o VetorCAD resolve',
      excerpt:
        'Contornos em escadinha são o defeito mais comum na vetorização de imagens. Entenda de onde ele vem e o que muda quando o traçado é feito com precisão sub-pixel.',
      sections: [
        {
          heading: 'O defeito que todo mundo reconhece',
          paragraphs: [
            'Você converte uma imagem em DXF, abre no CAD e a linha que parecia reta está cheia de degraus. Em um desenho para corte a laser ou CNC, isso vira vibração na máquina, acabamento ruim e retrabalho.',
          ],
        },
        {
          heading: 'De onde vem a escadinha',
          paragraphs: [
            'Uma imagem é uma grade de pixels. Muitos vetorizadores simplesmente andam pela borda dos pixels, e o resultado é um contorno feito só de segmentos horizontais e verticais, que nenhuma suavização posterior conserta por completo.',
          ],
        },
        {
          heading: 'Traçar o contorno entre os pixels',
          paragraphs: [
            'O VetorCAD faz diferente. Ele suaviza levemente a imagem e localiza, por interpolação, o ponto exato em que a borda cruza cada célula. Assim o contorno deixa de depender da grade e acompanha a forma real do desenho, inclusive em diagonais e curvas.',
            'Os traços finos, de um pixel de espessura, continuam preservados, e quem precisa da borda exata dos pixels pode escolher o modo Pixel.',
          ],
        },
        {
          heading: 'Linhas retas, círculos e arcos de verdade',
          paragraphs: [
            'Depois do contorno, o VetorCAD reconhece formas: segmentos quase horizontais ou verticais são alinhados aos eixos, retângulos ficam realmente retangulares e trechos circulares viram círculos e arcos em vez de dezenas de pequenos segmentos. O ajuste muda conforme o perfil escolhido, de arquitetura, mecânico ou precisão.',
            'O resultado é um arquivo mais leve, mais limpo e muito mais fácil de editar.',
          ],
        },
      ],
    },
    en: {
      title: 'Why your DXF comes out jagged, and how VetorCAD fixes it',
      excerpt:
        'Staircase contours are the most common flaw in image vectorization. Learn where it comes from and what changes when the outline is traced with sub-pixel precision.',
      sections: [
        {
          heading: 'The flaw everyone recognizes',
          paragraphs: [
            'You convert an image to DXF, open it in CAD and the line that looked straight is full of steps. In a drawing for laser cutting or CNC, that means machine vibration, poor finish and rework.',
          ],
        },
        {
          heading: 'Where the staircase comes from',
          paragraphs: [
            'An image is a grid of pixels. Many vectorizers simply walk along the pixel edges, and the result is an outline made only of horizontal and vertical segments, which no later smoothing fully fixes.',
          ],
        },
        {
          heading: 'Tracing the outline between pixels',
          paragraphs: [
            'VetorCAD does it differently. It lightly smooths the image and locates, by interpolation, the exact point where the edge crosses each cell. The outline stops depending on the grid and follows the real shape of the drawing, including diagonals and curves.',
            'Thin one-pixel strokes are still preserved, and anyone who needs the exact pixel edge can choose Pixel mode.',
          ],
        },
        {
          heading: 'Truly straight lines, circles and arcs',
          paragraphs: [
            'After the outline, VetorCAD recognizes shapes: nearly horizontal or vertical segments are aligned to the axes, rectangles become truly rectangular and circular sections turn into circles and arcs instead of dozens of tiny segments. The adjustment changes with the chosen profile: architecture, mechanical or precision.',
            'The result is a lighter, cleaner file that is much easier to edit.',
          ],
        },
      ],
    },
    es: {
      title: 'Por qué tu DXF sale con dientes de sierra, y cómo lo resuelve VetorCAD',
      excerpt:
        'Los contornos en escalera son el defecto más común al vectorizar imágenes. Entiende de dónde viene y qué cambia cuando el trazado se hace con precisión subpíxel.',
      sections: [
        {
          heading: 'El defecto que todos reconocen',
          paragraphs: [
            'Conviertes una imagen a DXF, la abres en CAD y la línea que parecía recta está llena de escalones. En un dibujo para corte láser o CNC, eso se traduce en vibración de la máquina, mal acabado y retrabajo.',
          ],
        },
        {
          heading: 'De dónde viene la escalera',
          paragraphs: [
            'Una imagen es una cuadrícula de píxeles. Muchos vectorizadores simplemente recorren el borde de los píxeles, y el resultado es un contorno hecho solo de segmentos horizontales y verticales, que ningún suavizado posterior corrige por completo.',
          ],
        },
        {
          heading: 'Trazar el contorno entre los píxeles',
          paragraphs: [
            'VetorCAD lo hace distinto. Suaviza levemente la imagen y ubica, por interpolación, el punto exacto en que el borde cruza cada celda. Así el contorno deja de depender de la cuadrícula y sigue la forma real del dibujo, incluso en diagonales y curvas.',
            'Los trazos finos, de un píxel de grosor, se conservan, y quien necesite el borde exacto de los píxeles puede elegir el modo Pixel.',
          ],
        },
        {
          heading: 'Líneas rectas, círculos y arcos de verdad',
          paragraphs: [
            'Después del contorno, VetorCAD reconoce formas: los segmentos casi horizontales o verticales se alinean con los ejes, los rectángulos quedan realmente rectangulares y los tramos circulares se vuelven círculos y arcos en lugar de decenas de segmentos pequeños. El ajuste cambia según el perfil elegido: arquitectura, mecánico o precisión.',
            'El resultado es un archivo más liviano, más limpio y mucho más fácil de editar.',
          ],
        },
      ],
    },
  },
  {
    slug: 'calibrar-a-escala-de-um-desenho',
    date: '2026-12-10',
    minutes: 3,
    product: 'VetorCAD',
    pt: {
      title: 'Como calibrar a escala de um desenho a partir de uma medida conhecida',
      excerpt:
        'Uma imagem não carrega tamanho real. Veja como usar uma cota ou um objeto de medida conhecida para que o DXF saia exatamente na escala do projeto.',
      sections: [
        {
          heading: 'Imagem não tem milímetros',
          paragraphs: [
            'Uma foto ou um desenho escaneado só sabe quantos pixels tem. Sem uma referência, o arquivo vetorial sai em unidades arbitrárias, e a peça que deveria medir 900 mm aparece com outro tamanho no CAD.',
          ],
        },
        {
          heading: 'O método: duas pontas e uma medida',
          paragraphs: [
            'Escolha, no próprio desenho, algo cuja medida real você conhece: uma cota, a largura de uma porta, a borda de uma chapa. No VetorCAD, marque os dois pontos dessa medida e informe o valor real e a unidade.',
            'O sistema calcula quanto vale cada pixel e aplica essa escala a todo o desenho. A partir daí, o painel mostra a escala atual, e os arquivos SVG e DXF saem no tamanho certo.',
          ],
        },
        {
          heading: 'Dicas para medir bem',
          paragraphs: [
            'Prefira a maior medida disponível: quanto mais longa a referência, menor o erro. Mantenha a tecla Shift pressionada para travar o segundo ponto na horizontal ou na vertical. E confira o resultado medindo uma segunda dimensão conhecida no CAD.',
          ],
        },
      ],
    },
    en: {
      title: 'How to calibrate a drawing\'s scale from a known measurement',
      excerpt:
        'An image carries no real-world size. See how to use a dimension or an object of known size so the DXF comes out exactly at the project scale.',
      sections: [
        {
          heading: 'Images don\'t have millimeters',
          paragraphs: [
            'A photo or scanned drawing only knows how many pixels it has. Without a reference, the vector file comes out in arbitrary units, and the part that should measure 900 mm shows up at a different size in CAD.',
          ],
        },
        {
          heading: 'The method: two ends and one measurement',
          paragraphs: [
            'Pick something in the drawing itself whose real size you know: a dimension, the width of a door, the edge of a plate. In VetorCAD, mark the two points of that measurement and enter the real value and unit.',
            'The system calculates what each pixel is worth and applies that scale to the whole drawing. From then on, the panel shows the current scale and the SVG and DXF files come out at the right size.',
          ],
        },
        {
          heading: 'Tips for measuring well',
          paragraphs: [
            'Prefer the longest measurement available: the longer the reference, the smaller the error. Hold Shift to lock the second point horizontally or vertically. And check the result by measuring a second known dimension in CAD.',
          ],
        },
      ],
    },
    es: {
      title: 'Cómo calibrar la escala de un dibujo a partir de una medida conocida',
      excerpt:
        'Una imagen no trae tamaño real. Mira cómo usar una cota o un objeto de medida conocida para que el DXF salga exactamente a la escala del proyecto.',
      sections: [
        {
          heading: 'Las imágenes no tienen milímetros',
          paragraphs: [
            'Una foto o un dibujo escaneado solo sabe cuántos píxeles tiene. Sin una referencia, el archivo vectorial sale en unidades arbitrarias, y la pieza que debería medir 900 mm aparece con otro tamaño en el CAD.',
          ],
        },
        {
          heading: 'El método: dos puntas y una medida',
          paragraphs: [
            'Elige, en el propio dibujo, algo cuya medida real conoces: una cota, el ancho de una puerta, el borde de una chapa. En VetorCAD, marca los dos puntos de esa medida e indica el valor real y la unidad.',
            'El sistema calcula cuánto vale cada píxel y aplica esa escala a todo el dibujo. A partir de ahí, el panel muestra la escala actual y los archivos SVG y DXF salen en el tamaño correcto.',
          ],
        },
        {
          heading: 'Consejos para medir bien',
          paragraphs: [
            'Prefiere la medida más larga disponible: cuanto más larga la referencia, menor el error. Mantén presionada la tecla Shift para fijar el segundo punto en horizontal o vertical. Y comprueba el resultado midiendo una segunda dimensión conocida en el CAD.',
          ],
        },
      ],
    },
  },
  {
    slug: 'metro-crime-vi-roda-no-navegador',
    date: '2026-12-06',
    minutes: 3,
    product: 'Metro Crime VI',
    pt: {
      title: 'Metro Crime VI: um jogo de mundo aberto que roda direto no navegador',
      excerpt:
        'Uma cidade de 18000 × 18000, veículos de terra, mar e ar e serviços de emergência em um único arquivo HTML, jogável em qualquer tela e instalável como app.',
      sections: [
        {
          heading: 'Sem instalar nada',
          paragraphs: [
            'O Metro Crime VI foi pensado para começar em segundos: você abre o link e joga. O jogo é uma página web construída com Canvas 2D e Web Audio, sem plugins e sem download obrigatório.',
          ],
        },
        {
          heading: 'Uma metrópole inteira',
          paragraphs: [
            'O mapa tem 18000 × 18000 unidades, com praia, aeroporto, porto e zona rural. Há carros, motos, lanchas, helicópteros e um caça, clima que muda sozinho e missões, rachas, assaltos, imóveis e negócios para quem quer construir seu império.',
            'Quem prefere ajudar a cidade pode assumir plantões na polícia, nos bombeiros ou no SAMU e chamar reforços pelo celular dentro do jogo.',
          ],
        },
        {
          heading: 'Jogue em qualquer tela',
          paragraphs: [
            'Funciona com teclado e mouse, com toque no celular e com manetes de PS4, PS5 e Xbox. Também pode ser instalado como app, em tela cheia, no celular ou no computador: abra o link no Chrome ou no Edge e use a opção de instalar.',
          ],
        },
      ],
    },
    en: {
      title: 'Metro Crime VI: an open-world game that runs right in the browser',
      excerpt:
        'An 18000 × 18000 city, land, sea and air vehicles and emergency services in a single HTML file, playable on any screen and installable as an app.',
      sections: [
        {
          heading: 'Nothing to install',
          paragraphs: [
            'Metro Crime VI was designed to start in seconds: you open the link and play. The game is a web page built with Canvas 2D and Web Audio, with no plugins and no mandatory download.',
          ],
        },
        {
          heading: 'An entire metropolis',
          paragraphs: [
            'The map is 18000 × 18000 units, with beach, airport, port and countryside. There are cars, motorbikes, boats, helicopters and a fighter jet, weather that changes on its own, and missions, street races, heists, properties and businesses for anyone who wants to build an empire.',
            'Those who prefer to help the city can take shifts with the police, firefighters or ambulance service and call for backup on the in-game phone.',
          ],
        },
        {
          heading: 'Play on any screen',
          paragraphs: [
            'It works with keyboard and mouse, phone touch and PS4, PS5 and Xbox controllers. It can also be installed as a full-screen app on your phone or computer: open the link in Chrome or Edge and use the install option.',
          ],
        },
      ],
    },
    es: {
      title: 'Metro Crime VI: un juego de mundo abierto que funciona directo en el navegador',
      excerpt:
        'Una ciudad de 18000 × 18000, vehículos de tierra, mar y aire y servicios de emergencia en un solo archivo HTML, jugable en cualquier pantalla e instalable como app.',
      sections: [
        {
          heading: 'Sin instalar nada',
          paragraphs: [
            'Metro Crime VI fue pensado para empezar en segundos: abres el enlace y juegas. El juego es una página web construida con Canvas 2D y Web Audio, sin plugins y sin descarga obligatoria.',
          ],
        },
        {
          heading: 'Una metrópolis entera',
          paragraphs: [
            'El mapa tiene 18000 × 18000 unidades, con playa, aeropuerto, puerto y zona rural. Hay autos, motos, lanchas, helicópteros y un caza, clima que cambia solo y misiones, carreras callejeras, asaltos, inmuebles y negocios para quien quiere construir su imperio.',
            'Quien prefiera ayudar a la ciudad puede asumir guardias en la policía, los bomberos o el SAMU y pedir refuerzos desde el celular dentro del juego.',
          ],
        },
        {
          heading: 'Juega en cualquier pantalla',
          paragraphs: [
            'Funciona con teclado y mouse, con toque en el celular y con controles de PS4, PS5 y Xbox. También se puede instalar como app a pantalla completa en el celular o en la computadora: abre el enlace en Chrome o Edge y usa la opción de instalar.',
          ],
        },
      ],
    },
  },
]
