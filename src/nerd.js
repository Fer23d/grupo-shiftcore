// "Curiosidade nerd": linguagens/tecnologias reais de cada projeto e uma curiosidade extra.
// `languages` são nomes próprios (não traduzidos). `fact` está em português e é traduzido pelo dicionário abaixo.
export const nerdFacts = {
  VetorCAD: {
    languages: ['TypeScript', 'Next.js', 'React', 'Three.js', 'PostgreSQL'],
    fact: 'O contorno não é traçado pela borda dos pixels: o VetorCAD interpola o ponto exato onde a borda cruza cada célula da imagem, por isso o DXF sai sem o serrilhado de escadinha. O visualizador 3D roda direto no navegador com Three.js.',
  },
  'Metro Crime VI': {
    languages: ['JavaScript', 'HTML5 Canvas', 'Web Audio API', 'PWA'],
    fact: 'Não usa engine nem biblioteca de jogos: a cidade inteira de 18000 × 18000 unidades, os veículos e os sons são desenhados e sintetizados por código em um único arquivo HTML de menos de 1 MB.',
  },
  LastOffice: {
    languages: ['JavaScript', 'CSS', 'HTML', 'Python'],
    fact: 'As 200 nações jogáveis (os 193 membros da ONU mais Vaticano, Palestina, Ilhas Cook, Niue, Kosovo, Taiwan e Saara Ocidental) nascem de dados abertos e de atributos gerados de forma determinística. Os testes rodam sem instalar nenhuma dependência.',
  },
  'Apontamento de Horas': {
    languages: ['TypeScript', 'React', 'Vite', 'Tailwind CSS'],
    fact: 'O RDO em PDF A4 paisagem é gerado no próprio navegador. A Lista de Documentos em Excel (.xlsx) também é lida ali mesmo, para preencher os campos sozinho.',
  },
  Bolso: {
    languages: ['JavaScript', 'Node.js', 'SQLite', 'HTML'],
    fact: 'Por padrão os seus lançamentos ficam só no navegador, sem banco central, com backup em JSON. Uma sincronização criptografada pelo Google Drive está sendo preparada para não depender de um servidor de dados.',
  },
  'Futebol Analytics': {
    languages: ['TypeScript', 'React', 'Python'],
    fact: 'Enquanto não há dados reais, o dashboard roda uma partida simulada, fisicamente plausível e com os defeitos reais de cada fonte, vídeo e sensor. Assim dá para desenhar o produto antes de ter dados de verdade.',
  },
}

const rows = [
  ['Curiosidade nerd', 'Nerd fact', 'Curiosidad nerd'],
  ['Feito com', 'Built with', 'Hecho con'],
  ['Copiar', 'Copy', 'Copiar'],
  ['Copiado', 'Copied', 'Copiado'],
  ['Canal aberto', 'Channel open', 'Canal abierto'],
  ['Horário em São Paulo', 'São Paulo time', 'Hora en São Paulo'],
  ['Mínimo de 12 caracteres', 'At least 12 characters', 'Mínimo de 12 caracteres'],
  ['Mensagem recebida', 'Message received', 'Mensaje recibido'],
  ['Obrigado pelo contato!', 'Thanks for getting in touch!', '¡Gracias por tu contacto!'],
  ['Enviar outra mensagem', 'Send another message', 'Enviar otro mensaje'],
  ['Produtos', 'Products', 'Productos'],
  ['Idiomas', 'Languages', 'Idiomas'],
  ['Shiftcore em números', 'Shiftcore in numbers', 'Shiftcore en números'],
  ['Tecnologias que usamos', 'Technologies we use', 'Tecnologías que usamos'],
  [nerdFacts.VetorCAD.fact,
    'The outline is not traced along the pixel edges: VetorCAD interpolates the exact point where the edge crosses each cell of the image, which is why the DXF comes out without the staircase jaggedness. The 3D viewer runs right in the browser with Three.js.',
    'El contorno no se traza por el borde de los píxeles: VetorCAD interpola el punto exacto donde el borde cruza cada celda de la imagen, por eso el DXF sale sin el dentado en escalera. El visor 3D funciona directo en el navegador con Three.js.'],
  [nerdFacts['Metro Crime VI'].fact,
    'It uses no engine or game library: the entire 18000 × 18000 unit city, the vehicles and the sounds are drawn and synthesized by code in a single HTML file under 1 MB.',
    'No usa motor ni biblioteca de juegos: toda la ciudad de 18000 × 18000 unidades, los vehículos y los sonidos se dibujan y sintetizan por código en un único archivo HTML de menos de 1 MB.'],
  [nerdFacts.LastOffice.fact,
    'The 200 playable nations (the 193 UN members plus Vatican City, Palestine, the Cook Islands, Niue, Kosovo, Taiwan and Western Sahara) are born from open data and deterministically generated attributes. The tests run without installing any dependency.',
    'Las 200 naciones jugables (los 193 miembros de la ONU más el Vaticano, Palestina, las Islas Cook, Niue, Kosovo, Taiwán y el Sáhara Occidental) nacen de datos abiertos y de atributos generados de forma determinista. Las pruebas se ejecutan sin instalar ninguna dependencia.'],
  [nerdFacts['Apontamento de Horas'].fact,
    'The landscape A4 PDF daily report (RDO) is generated in the browser itself. The Excel (.xlsx) document list is also read right there, to fill in the fields automatically.',
    'El RDO en PDF A4 horizontal se genera en el propio navegador. La Lista de Documentos en Excel (.xlsx) también se lee allí mismo, para completar los campos automáticamente.'],
  [nerdFacts.Bolso.fact,
    'By default your entries stay only in the browser, with no central database, with a JSON backup. An encrypted Google Drive sync is being prepared so it does not depend on a data server.',
    'Por defecto tus registros quedan solo en el navegador, sin base de datos central, con copia de seguridad en JSON. Se está preparando una sincronización cifrada con Google Drive para no depender de un servidor de datos.'],
  [nerdFacts['Futebol Analytics'].fact,
    'While there is no real data, the dashboard runs a physically plausible simulated match with the real flaws of each source, video and sensor. This way the product can be designed before real data exists.',
    'Mientras no hay datos reales, el dashboard ejecuta un partido simulado, físicamente plausible y con los defectos reales de cada fuente, video y sensor. Así se puede diseñar el producto antes de tener datos de verdad.'],
]

export const nerdDictionary = Object.fromEntries(rows.map(([pt, en, es]) => [pt, [en, es]]))
