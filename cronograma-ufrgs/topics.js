// Banco de dados completo do Cronograma UFRGS Medicina - 22 Semanas (Junho a Outubro de 2026)

const UFRGS_BOOKS = [
  { id: 1, title: "Ideias para adiar o fim do mundo", author: "Ailton Krenak", pages: 80, category: "Ensaios / Contemporâneo", read: true },
  { id: 2, title: "Macunaíma", author: "Mário de Andrade", pages: 180, category: "Modernismo (Semana de 22)", read: false },
  { id: 3, title: "A fúria", author: "Silvina Ocampo", pages: 200, category: "Contos / Literatura Argentina", read: false, missing: true },
  { id: 4, title: "A teus pés", author: "Ana Cristina Cesar", pages: 120, category: "Poesia / Geração Marginal", read: false, missing: true },
  { id: 5, title: "Quincas Borba", author: "Machado de Assis", pages: 280, category: "Realismo / Psicologia", read: false },
  { id: 6, title: "O Demônio Familiar", author: "José de Alencar", pages: 100, category: "Teatro / Romantismo", read: true },
  { id: 7, title: "Mrs. Dalloway", author: "Virginia Woolf", pages: 220, category: "Modernismo Inglês / Fluxo de Consciência", read: false },
  { id: 8, title: "A visão das plantas", author: "Djaimilia Pereira de Almeida", pages: 90, category: "Literatura Portuguesa Contemporânea", read: false },
  { id: 9, title: "Niketche: uma história de poligamia", author: "Paulina Chiziane", pages: 300, category: "Literatura Moçambicana / Pós-Colonial", read: false },
  { id: 10, title: "O avesso da pele", author: "Jeferson Tenório", pages: 190, category: "Literatura Brasileira Contemporânea", read: false },
  { id: 11, title: "Mas em que mundo tu vive", author: "José Falero", pages: 150, category: "Crônicas / Literatura Gaúcha", read: false },
  { id: 12, title: "Seleta de Canções", author: "Lupicínio Rodrigues", pages: 16, category: "Canção Popular Brasileira", read: false, isSongs: true, songs: [
    "Cadeira vazia (com Alcides Gonçalves)",
    "Castigo (com Alcides Gonçalves)",
    "Cevando o amargo (com Piratini)",
    "Dona Divergência (com Felisberto Martins)",
    "Ela disse-me assim (Vai embora)",
    "Esses moços (Pobres moços)",
    "Foi assim",
    "Loucura",
    "Maria Rosa (com Alcides Gonçalves)",
    "Migalhas (com Felisberto Martins)",
    "Namorados",
    "Nervos de Aço",
    "Nunca",
    "Se acaso você chegasse (com Felisberto Martins)",
    "Vingança",
    "(Xote da) Felicidade"
  ]}
];

const UFRGS_WEEKS = [
  {
    week: 1,
    dates: "01/Jun - 07/Jun",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🧬 Introdução à Bioquímica Celular", "🧬 Água, Sais Minerais e propriedades biológicas"] },
        afternoon: { subject: "Matemática", topics: ["ℕ Conjuntos Numéricos: Naturais e Inteiros", "ℕ Números Primos, Divisibilidade, MDC e MMC"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Compreensão global e interpretação de textos", "📖 Significação contextual de trechos e palavras"] },
        morning2: { subject: "Literatura", topics: ["🎭 Introdução à Análise Literária: Gêneros e Recursos Estilísticos", "🎭 Renascimento: Gil Vicente (Farsa de Inês Pereira)"] },
        afternoon: { subject: "Física", topics: ["🚀 Cinemática: Grandezas escalares e vetoriais", "🚀 Movimento Retilíneo Uniforme (MRU)"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🔬 Estados da matéria (Sólido, Líquido, Gasoso)", "🔬 Substâncias puras, Misturas homogêneas e heterogêneas"] },
        afternoon: { subject: "Geografia", topics: ["🔭 Elementos do universo: Sistema Solar", "🔭 Terra e Lua: Características e dinâmica gravitacional"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🧬 Carboidratos e Lipídios: Estrutura, classificação e funções energéticas"] },
        afternoon: { subject: "História", topics: ["🏛️ Sociedades Antigas do Oriente (Egito e Mesopotâmia): Produção e cultura", "🏛️ Relações sociais, políticas e de servidão no Antigo Oriente"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Ortografia Oficial Vigente", "✍️ Relações entre fonema e letra"] },
        morning2: { subject: "Redação", topics: ["📝 Introdução à Redação UFRGS: A estrutura dissertativa-argumentativa", "📝 Diferenças entre redação UFRGS e ENEM (Foco reflexivo e autoral)"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Leitura Instrumental: Fatores de contextualização (Autoria, veículo, público)"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 01 (Diagnóstico): Resolução de questões UFRGS", "🔄 Revisão semanal dos tópicos estudados na Semana 1"] }
      }
    }
  },
  {
    week: 2,
    dates: "08/Jun - 14/Jun",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🧬 Proteínas: Aminoácidos, ligação peptídica e estrutura proteica", "🧬 Enzimas: Mecanismo de chave-fechadura e fatores que afetam a atividade"] },
        afternoon: { subject: "Matemática", topics: ["ℕ Números Racionais: Operações com frações, dízimas e notação científica", "ℕ Razões, Proporções e Grandezas diretamente/inversamente proporcionais"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Inferências textuais e pressupostos", "📖 Elementos coesivos (Pronomes, conjunções e advérbios no texto)"] },
        morning2: { subject: "Literatura", topics: ["🎭 Camões: Lírica (Sonetos de amor, tempo e desconcerto do mundo)", "🎭 Camões: Épica (Os Lusíadas - Cantos principais e estrutura)"] },
        afternoon: { subject: "Física", topics: ["🚀 Movimento Retilíneo Uniformemente Variado (MRUV)", "🚀 Queda Livre e Lançamento Vertical"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🔬 Propriedades físicas de substâncias puras e misturas (Ponto de fusão, ebulição, densidade)", "🔬 Curvas de aquecimento, resfriamento e eutéticos/azeotrópicos"] },
        afternoon: { subject: "Geografia", topics: ["🧭 Meios de orientação espacial", "🧭 Movimentos da Terra (Rotação, Translação) e consequências (Estações)"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🧬 Ácidos Nucleicos: Estrutura do DNA e RNA, Watson & Crick"] },
        afternoon: { subject: "História", topics: ["🏛️ Grécia Antiga: Esparta vs Atenas, Período Clássico e Democracia", "🏛️ Helenismo e legado cultural do mundo grego para o Ocidente"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Morfologia: Estrutura e formação de palavras (Derivação e Composição)", "✍️ Prefixos e sufixos eruditos na língua portuguesa"] },
        morning2: { subject: "Redação", topics: ["📝 Planejamento de texto: Definição do ponto de vista e tese UFRGS", "📝 Análise de redações nota máxima da UFRGS: Tópicos recorrentes"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Conteúdo do texto: Tema central, ideias principais e secundárias"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 02 (UFRGS Geral)", "🔄 Revisão semanal: Foco em Fórmulas de Cinemática e Química Geral"] }
      }
    }
  },
  {
    week: 3,
    dates: "15/Jun - 21/Jun",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🧬 Citologia: Membrana Plasmática, estrutura de mosaico fluido", "🧬 Processos de transporte: Difusão, Osmose e Transporte Ativo"] },
        afternoon: { subject: "Matemática", topics: ["ℕ Porcentagem simples e aplicações no cotidiano", "ℕ Matemática Financeira: Juros simples e compostos"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Estruturação do texto e coerência parágrafo a parágrafo", "📖 Tipologia textual: Narrativo, Descritivo, Dissertativo"] },
        morning2: { subject: "Literatura", topics: ["🎭 Literatura Colonial: Literatura informativa (Carta de Caminha)", "🎭 Diários e relatos de viajantes no Brasil quinhentista"] },
        afternoon: { subject: "Física", topics: ["🚀 Movimentos bidimensionais: Lançamento oblíquo e horizontal", "🚀 Movimento Circular Uniforme (MCU): Velocidade linear e angular, frequência"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🔬 Solubilidade: Fases de um sistema, coeficientes e curvas de solubilidade", "🔬 Soluções saturadas, insaturadas e supersaturadas"] },
        afternoon: { subject: "Geografia", topics: ["🧭 Fusos horários: Regras e cálculos globais e do Brasil", "🗺️ Coordenadas Geográficas: Latitude e Longitude"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🧬 Citoplasma: Citoesqueleto e organelas não-membranosas (Ribossomos, Centríolos)"] },
        afternoon: { subject: "História", topics: ["🏛️ Roma Antiga: Monarquia, República e as tensões sociais dos patrícios e plebeus", "🏛️ Império Romano: Pax Romana, expansão territorial e o surgimento do Cristianismo"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Classes de palavras: Substantivo, Adjetivo e Artigo (Emprego estilístico)", "✍️ Numeral e Pronomes pessoais e possessivos"] },
        morning2: { subject: "Redação", topics: ["📝 Estruturação de Parágrafo: O tópico frasal e a expansão argumentativa", "📝 Articulação de repertório sociocultural filosófico e sociológico"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Recursos linguísticos: Uso de anafóricos, dêiticos e referentes textuais"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Resolução de provas anteriores UFRGS", "🔄 Revisão semanal: Citologia e Solubilidade"] }
      }
    }
  },
  {
    week: 4,
    dates: "22/Jun - 28/Jun",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🧬 Organelas Membranosas: Retículos endoplasmáticos, Complexo de Golgi e Lisossomos", "🧬 Digestão celular: Autofagia e Heterofagia"] },
        afternoon: { subject: "Matemática", topics: ["ℕ Números Reais: Operações, simplificação de expressões, intervalos e valor absoluto", "ℕ Desigualdades numéricas e propriedades de desigualdades"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Gêneros textuais jornalísticos, crônica, ensaio e artigo de opinião", "📖 Variação linguística e contextos sociais da comunicação"] },
        morning2: { subject: "Literatura", topics: ["🎭 Barroco: Introdução histórica e dualidade barroca", "🎭 Barroco: Gregório de Matos Guerra (Poesia lírica, amorosa e satírica)"] },
        afternoon: { subject: "Física", topics: ["🔧 Dinâmica: Ponto material e as Três Leis de Newton", "🔧 Aplicações das Leis de Newton: Força de tração, plano inclinado, polias"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🔬 Métodos de separação de misturas (Filtração, decantação, destilação simples/fracionada)", "🔬 Pressão de vapor e Diagrama de fases de substâncias puras"] },
        afternoon: { subject: "Geografia", topics: ["🗺️ Elementos de Cartografia: Escalas geográficas (Cálculos de distância)", "🗺️ Projeções Cartográficas: Cilíndricas, Cônicas, Azimutais (Mercator vs Peters)"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🧬 Organelas Energéticas: Mitocôndrias e Plastos (Cloroplastos)", "🧬 Introdução à Respiração Celular e Fermentação"] },
        afternoon: { subject: "História", topics: ["🏛️ Crise do Império Romano e invasões bárbaras", "🏰 Alta Idade Média: Origens do Feudalismo, relações de suserania e vassalagem"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Pronomes Relativos, Demonstrativos e Indefinidos: Sintaxe e coesão", "✍️ Flexão Nominal de gênero e número nos nomes"] },
        morning2: { subject: "Redação", topics: ["📝 Mecanismos de Coesão Textual interparágrafo e intraparágrafo", "📝 Uso adequado de conectores de causa, concessão, oposição e conclusão"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Operadores argumentativos e conectivos lógicos em espanhol"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 03 (UFRGS)", "🔄 Revisão semanal: Dinâmica de Newton e Cartografia"] }
      }
    }
  },
  {
    week: 5,
    dates: "29/Jun - 05/Jul",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🧬 Núcleo Celular: Cromatina, Cromossomos e Cariótipo", "🧬 Divisão Celular: Ciclo celular e a Mitose detalhada"] },
        afternoon: { subject: "Matemática", topics: ["🔢 Números Complexos: Definição, unidade imaginária e forma algébrica", "🔢 Complexos: Operações básicas na forma algébrica"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Sintaxe: Oração, Sujeito (Classificações e identificação no texto)", "📖 Predicado: Nominal, Verbal e Verbo-Nominal"] },
        morning2: { subject: "Literatura", topics: ["🎭 Barroco: Padre Antônio Vieira (Sermões políticos e religiosos)", "🎭 Leituras Obrigatórias: Análise profunda do estilo de Vieira"] },
        afternoon: { subject: "Física", topics: ["🔧 Força de Atrito (Estático e Dinâmico): Coeficientes e aplicações", "🔧 Força Centrípeta e dinâmica em curvas verticais/horizontais"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["⚛️ Evolução dos Modelos Atômicos: Dalton, Thomson e Rutherford", "⚛️ Modelo de Rutherford-Bohr: Níveis de energia e transições eletrônicas"] },
        afternoon: { subject: "Geografia", topics: ["🗺️ Tecnologias Cartográficas modernas: Sensoriamento remoto", "🗺️ Sistema de Informação Geográfica (SIG) e Geoprocessamento"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🧬 Divisão Celular: Meiose detalhada (I e II) e Crossing-over"] },
        afternoon: { subject: "História", topics: ["🏰 Sociedade Feudal: Estruturação das três ordens e economia agrária", "🏰 O papel político, cultural e ideológico da Igreja Católica na Idade Média"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Verbos: Estrutura, classificação e as três conjugações regulares", "✍️ Tempos e modos verbais do indicativo"] },
        morning2: { subject: "Redação", topics: ["📝 Construção do repertório literário a partir das Leituras Obrigatórias", "📝 Redação de Treino 01: Tema de cunho reflexivo/filosófico"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Elementos de Vocabulário: Paráfrases e equivalências contextuais"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado UFRGS completo por matéria", "🔄 Revisão semanal: Meiose e Modelos Atômicos"] }
      }
    }
  },
  {
    week: 6,
    dates: "06/Jul - 12/Jul",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🧬 Histologia Animal: Tecido Epitelial e conjuntivos propriamente ditos", "🧬 Tecidos conjuntivos de sustentação (Cartilaginoso e Ósseo) e Sanguíneo"] },
        afternoon: { subject: "Matemática", topics: ["🔢 Números Complexos: Forma trigonométrica e representação no plano de Argand-Gauss", "🔢 Complexos: Multiplicação, divisão e potenciação na forma trigonométrica (Fórmula de Moivre)"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Termos integrantes da oração: Objeto direto/indireto, Complemento Nominal", "📖 Agente da Passiva e Vozes Verbais (Ativa, Passiva analítica/sintética, Reflexiva)"] },
        morning2: { subject: "Literatura", topics: ["🎭 Arcadismo no Brasil: Contexto da Inconfidência Mineira", "🎭 Cláudio Manuel da Costa (Sonetos pastoris e neoclássicos)"] },
        afternoon: { subject: "Física", topics: ["🔧 Estática do Ponto Material e do Corpo Rígido: Torque/Momento de uma força", "🔧 Centro de gravidade e condições de equilíbrio estático"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["⚛️ Estrutura Atômica: Prótons, nêutrons, elétrons, isótopos, isóbaros e isótonos", "⚛️ Formação de íons e séries isoeletrônicas"] },
        afternoon: { subject: "Geografia", topics: ["🌎 Estrutura Interna da Terra: Crosta, Manto e Núcleo", "🌎 Rochas e Minerais: Classificação das rochas (Ígneas, Metamórficas, Sedimentares)"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🧬 Histologia Animal: Tecido Muscular (Liso, Estriado Esquelético/Cardíaco) e Tecido Nervoso"] },
        afternoon: { subject: "História", topics: ["🏰 O surgimento e a expansão do Islão: Império Árabe e cultura islâmica", "🏰 Conflitos medievais: As Cruzadas e o impacto na reabertura do Mediterrâneo"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Verbos: Tempos e modos do subjuntivo e formas nominais", "✍️ Flexão verbal irregular: Verbos abundantes, defectivos e anômalos"] },
        morning2: { subject: "Redação", topics: ["📝 Desenvolvimento: Estrutura de argumentação lógica por oposição e contraste", "📝 Estratégias para evitar a cópia ou paráfrase pobre do texto de apoio"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Oposições semânticas e relações de sinônimos/antônimos"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 04 (Foco Linguagens)", "🔄 Revisão semanal: Complexos e Torque"] }
      }
    }
  },
  {
    week: 7,
    dates: "13/Jul - 19/Jul",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🌱 Origem da vida: Teoria da Evolução Química, Oparin e Haldane, Miller-Urey", "🌱 Diversidade dos seres vivos: Regras de Nomenclatura Científica e Categorias Taxonômicas"] },
        afternoon: { subject: "Matemática", topics: ["🔢 Variáveis e Funções: Domínio, contradomínio, imagem e estudo de gráficos", "🔢 Funções injetoras, sobrejetoras, bijetoras e Função Inversa"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Termos acessórios da oração: Adjunto adnominal, adverbial e aposto", "📖 Diferença entre Adjunto Adnominal e Complemento Nominal (Clássico UFRGS!)"] },
        morning2: { subject: "Literatura", topics: ["🎭 Tomás Antônio Gonzaga: Liras de Marília de Dirceu (Arcadismo)", "🎭 Tomás Antônio Gonzaga: Cartas Chilenas (Sátira social e política)"] },
        afternoon: { subject: "Física", topics: ["🌍 Gravitação: Contextualização histórica e as Leis de Kepler", "🌍 Lei da Atração Gravitacional de Newton e gravidade local"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["⚛️ Tabela Periódica: Organização em períodos e grupos modernos (1 a 18)", "⚛️ Configuração eletrônica na Tabela Periódica (Diagrama de Linus Pauling)"] },
        afternoon: { subject: "Geografia", topics: ["🌎 Escala do Tempo Geológico e Eras Geológicas", "🌎 Teoria da Deriva Continental e Tectônica de Placas"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🌱 Sistemática e Cladogramas: Grupos monofiléticos, parafiléticos e polifiléticos"] },
        afternoon: { subject: "História", topics: ["🏰 Baixa Idade Média: Renascimento comercial e urbano, corporações de ofício", "🏰 Crise do Século XIV: A Peste Negra, Guerra dos Cem Anos e revoltas camponesas"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Classes de palavras: Advérbios, Preposições e Conjunções Coordenativas", "✍️ Valores semânticos das preposições no contexto"] },
        morning2: { subject: "Redação", topics: ["📝 Conclusão UFRGS: Retomada da tese e fechamento reflexivo, sem proposta de intervenção obrigatória", "📝 Redação de Treino 02: Tema filosófico complexo"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Relações contextuais e formação de palavras (Derivação por sufixos/prefixos)"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 05 (UFRGS Matemática e Física)", "🔄 Revisão semanal: Cladogramas e Tectônica de Placas"] }
      }
    }
  },
  {
    week: 8,
    dates: "20/Jul - 26/Jul",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🌱 Vírus: Estrutura acelular, ciclos lítico e lisogênico, principais viroses humanas", "🌱 Reino Monera: Arqueas, Bactérias, parede celular de peptidoglicano e reprodução bacteriana"] },
        afternoon: { subject: "Matemática", topics: ["🔢 Grandezas Proporcionais e representação de transformações de funções: y=f(x)+k, y=f(x+k)", "🔢 Função Linear e Função Afim (1º grau): Gráficos, coeficientes angular/linear, zero da função"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Período Composto: Coordenação e Conjunções Coordenativas no texto", "📖 Orações coordenadas sindéticas aditivas, adversativas, alternativas, conclusivas, explicativas"] },
        morning2: { subject: "Literatura", topics: ["🎭 Épica Arcádica: Basílio da Gama (O Uraguai - conflitos e representação indígena)", "🎭 Romantismo: O advento do folhetim e a formação do leitor nacional"] },
        afternoon: { subject: "Física", topics: ["💥 Quantidade de Movimento Linear (Momento Linear) e Impulso de uma força", "💥 Centro de Massa de um sistema de partículas e seu movimento"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["⚛️ Propriedades Periódicas: Raio atômico e Energia de ionização (Tendências na tabela)", "⚛️ Propriedades Periódicas: Eletronegatividade, Afinidade eletrônica e Caráter metálico"] },
        afternoon: { subject: "Geografia", topics: ["⛰️ Geomorfologia: Agentes Internos (Endógenos) do relevo - Tectonismo, Vulcanismo, Abalos sísmicos", "⛰️ Geomorfologia: Agentes Externos (Exógenos) do relevo - Intemperismo químico/físico, Erosão"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🌱 Reino Protista: Protozoários e Algas. Principais protozooses humanas (Chagas, Malária, Leishmaniose)"] },
        afternoon: { subject: "História", topics: ["⛵ Transição do Feudalismo para o Capitalismo: Ascensão da Burguesia comercial", "⛵ Expansão Marítima Europeia e a exploração de novos continentes"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Conjunções Subordinativas integrantes e adverbiais", "✍️ Funções sintáticas e estilísticas das conjunções subordinativas"] },
        morning2: { subject: "Redação", topics: ["📝 Recursos de coesão lexical: Sinonímia, antonímia e hiperonímia para evitar repetições", "📝 Exercícios de vocabulário e escolha vocabular premium"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Gramática Aplicada: Nomes (Substantivos e Adjetivos, gênero e número)"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 06 (Língua Portuguesa e Literatura)", "🔄 Revisão semanal: Ciclos de Vírus e Propriedades Periódicas"] }
      }
    }
  },
  {
    week: 9,
    dates: "27/Jul - 02/Ago",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🌱 Reino Fungi: Características celulares, hifas, micélio, nutrição por absorção e reprodução", "🌱 Reino Plantae: Transição evolutiva, Briófitas (Características, ciclo de vida com alternância de gerações)"] },
        afternoon: { subject: "Matemática", topics: ["🔢 Função Quadrática (2º grau): Zeros da função (Fórmula de Bhaskara), concavidade", "🔢 Vértice da parábola: Pontos de máximo e mínimo e problemas de otimização"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Orações Subordinadas Substantivas: Classificação completa (Subjetiva, Objetiva, etc.)", "📖 Funções do \"que\" e do \"se\" como conjunção integrante"] },
        morning2: { subject: "Literatura", topics: ["🎭 Romantismo na Poesia - 1ª Geração (Nacionalista/Indigenista): Gonçalves Dias", "🎭 Romantismo na Poesia - 2ª Geração (Ultrarromântica/Mal do Século): Álvares de Azevedo"] },
        afternoon: { subject: "Física", topics: ["💥 Lei da Conservação da Quantidade de Movimento Linear em sistemas isolados", "💥 Colisões Elásticas e Inelásticas unidimensionais"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🔬 Ligações Químicas: Ligação Iônica (Transferência de elétrons e retículos cristalinos)", "🔬 Ligação Covalente (Compartilhamento de elétrons, ligações simples, duplas e triplas) e Metálica"] },
        afternoon: { subject: "Geografia", topics: ["⛰️ Classificações do Relevo Brasileiro: Aroldo de Azevedo, Aziz Ab'Saber e Jurandyr Ross", "⛰️ ⭐ Relevo do Rio Grande do Sul: Planalto Meridional, Depressão Central e Planície Costeira"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🌱 Reino Plantae: Pteridófitas (Surgimento de tecidos condutores, dominância da fase esporofítica)"] },
        afternoon: { subject: "História", topics: ["🎨 Renascimento Cultural e Científico: Antropocentrismo, humanismo e os grandes pintores/cientistas", "⛪ Reforma Protestante e Contrarreforma Católica: Luteranismo, Calvinismo, Anglicanismo e Concílio de Trento"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Orações Subordinadas Adjetivas explicativas e restritivas", "✍️ Funções sintáticas e semânticas dos pronomes relativos nas orações adjetivas"] },
        morning2: { subject: "Redação", topics: ["📝 Coerência Textual: Não contradição e relevância dos argumentos na redação", "📝 Redação de Treino 03: Tema social controverso"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Gramática Aplicada: Pronomes pessoais, demonstrativos e possessivos"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 07 (UFRGS Exatas)", "🔄 Revisão semanal: Reino Fungi, Função Quadrática e Colisões"] }
      }
    }
  },
  {
    week: 10,
    dates: "03/Ago - 09/Ago",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🌱 Reino Plantae: Gimnospermas (Surgimento de sementes e grãos de pólen, independência da água)", "🌱 Reino Plantae: Angiospermas (Surgimento de flores e frutos, dupla fecundação)"] },
        afternoon: { subject: "Matemática", topics: ["🔢 Inequações de 1º e 2º graus: Métodos algébricos e análise gráfica", "🔢 Resolução gráfica de sistemas de equações e inequações lineares/quadráticas"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Orações Subordinadas Adverbiais: Classificação e conjunções subordinativas correspondentes", "📖 Orações Reduzidas (Infinitivo, Gerúndio, Particípio): Reconhecimento e equivalência"] },
        morning2: { subject: "Literatura", topics: ["🎭 Romantismo na Poesia - 3ª Geração (Condoreira/Social): Castro Alves", "🎭 Romantismo no Romance Urbano e Regionalista: José de Alencar (Senhora, O Guarani)"] },
        afternoon: { subject: "Física", topics: ["⚡ Trabalho de forças constantes e variáveis", "⚡ Potência mecânica e rendimento de motores"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🔬 Fórmulas Químicas: Representação eletrônica (Lewis), molecular e estrutural plana", "🔬 Geometria Molecular: Teoria da Repulsão dos Pares de Elétrons da Camada de Valência (VSEPR)"] },
        afternoon: { subject: "Geografia", topics: ["🌱 Gênese dos Solos: Intemperismo, horizontes do solo (O, A, B, C)", "🌱 Classificação e Conservação dos solos: Práticas contra erosão (Curvas de nível, terraceamento)"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🌱 Fisiologia Vegetal: Transporte de seiva bruta (Teoria da Tensão-Coesão) e elaborada (Fluxo de massa)"] },
        afternoon: { subject: "História", topics: ["👑 Formação dos Estados Nacionais Modernos (Absolutismo): O papel de Portugal, Espanha, França e Inglaterra", "👑 Teóricos do Absolutismo: Maquiavel, Hobbes e Bossuet"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Pronomes de tratamento e pronomes átonos", "✍️ Sintaxe de colocação pronominal (Próclise, Ênclise e Mesóclise)"] },
        morning2: { subject: "Redação", topics: ["📝 Técnicas de contextualização na Introdução: Alusão histórica e literária", "📝 Uso produtivo de citações diretas e indiretas de filósofos"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Gramática Aplicada: Uso de artigos (Definidos e indefinidos, contraste Lo vs El)"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 08 (Biologia e Química)", "🔄 Revisão semanal: Angiospermas, Geometria Molecular e Solos"] }
      }
    }
  },
  {
    week: 11,
    dates: "10/Ago - 16/Ago",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🌱 Zoologia: Invertebrados inferiores - Poríferos, Cnidários e Platelmintos (Características e parasitoses)", "🌱 Zoologia: Nematelmintos (Lombriga, Ancilóstomo) e Moluscos (Características embrionárias e corporais)"] },
        afternoon: { subject: "Matemática", topics: ["🔼 Progressões Aritméticas (PA): Definição, termo geral e propriedades", "🔼 PA: Interpolação aritmética e fórmula da soma dos termos de uma PA"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Equivalência e transformação de estruturas de oração", "📖 Discurso Direto, Indireto e Indireto Livre: Transposição e estilística"] },
        morning2: { subject: "Literatura", topics: ["🎭 Romantismo no Romance de Costumes: Manuel Antônio de Almeida (Memórias de um Sargento de Milícias)", "🎭 Romantismo no Teatro: Martins Pena (Comédias de costumes)"] },
        afternoon: { subject: "Física", topics: ["⚡ Energia Cinética e Teorema do Trabalho-Energia Cinética", "⚡ Forças Conservativas (Gravitacional, Elástica, Elétrica) e Energia Potencial"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🔬 Polaridade das Ligações Químicas e Polaridade Molecular (Vetor momento dipolo)", "🔬 Ligações Intermoleculares: Van der Waals (Dipolo induzido, dipolo-dipolo) e Ligações de Hidrogênio"] },
        afternoon: { subject: "Geografia", topics: ["🌱 ⭐ Solos do Rio Grande do Sul: Latossolos e a conservação no pampa", "☁️ Atmosfera Terrestre: Composição, camadas (Troposfera a Exosfera) e dinâmica do Tempo vs Clima"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🌱 Zoologia: Anelídeos (Metameria) e Artrópodes (Exoesqueleto de quitina, apêndices articulados, classes principais)"] },
        afternoon: { subject: "História", topics: ["💰 O Antigo Sistema Colonial: O mercantilismo nas colônias da América", "💰 A colonização portuguesa no Brasil: Capitanias hereditárias, Governo Geral e economia açucareira"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Crase: Regras gerais de uso do acento grave indicador de crase", "✍️ Casos especiais, facultativos e proibitivos de crase"] },
        morning2: { subject: "Redação", topics: ["📝 Organização do argumento em silogismos e indução lógica", "📝 Redação de Treino 04: Tema com base na lista de Leituras Obrigatórias"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Gramática Aplicada: Verbos regulares e conjugações principais"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 09 (UFRGS Matemática e Física)", "🔄 Revisão semanal: Invertebrados, Forças Intermoleculares e PA"] }
      }
    }
  },
  {
    week: 12,
    dates: "17/Ago - 23/Ago",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🌱 Zoologia: Equinodermos (Sistema ambulacral) e Cordados (Notocorda, fendas faríngeas, tubo nervoso)", "🌱 Cordados: Peixes (Condrictes/Osteíctes) e Anfíbios (Dupla vida, respiração cutânea e pulmão primitivo)"] },
        afternoon: { subject: "Matemática", topics: ["🔼 Progressões Geométricas (PG): Definição, termo geral e classificação", "🔼 PG: Interpolação geométrica e soma dos termos de uma PG (Finita e Infinita)"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Regência Verbal: Regras gerais e regência dos principais verbos transitivos", "📖 Regência Nominal: Casos frequentes na língua escrita padrão"] },
        morning2: { subject: "Literatura", topics: ["🎭 Realismo no Brasil: O contexto do final do Império, abolição e república", "🎭 Machado de Assis: Romances da primeira fase vs romances da maturidade"] },
        afternoon: { subject: "Física", topics: ["⚡ Lei da Conservação da Energia Mecânica em sistemas conservativos", "⚡ Trabalho de forças não conservativas (Atrito) e conservação da energia total"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🔬 Propriedades dos compostos iônicos, moleculares, covalentes e metálicos", "🔬 Limitações dos modelos clássicos de ligação química"] },
        afternoon: { subject: "Geografia", topics: ["☁️ Elementos do Clima: Temperatura, Pressão e Umidade", "☁️ Fatores do Clima: Latitude, Altitude, Maritimidade/Continentalidade, Relevo"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🌱 Cordados: Répteis (Ovo amniótico, conquista definitiva da terra), Aves (Homeotermia, penas, adaptação ao voo) e Mamíferos (Glândulas mamárias, diafragma)"] },
        afternoon: { subject: "História", topics: ["👑 O Iluminismo e o Despotismo Esclarecido: Críticas ao Antigo Regime", "👑 As Revoluções Burguesas na Inglaterra: Revolução Puritana e Revolução Gloriosa"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Concordância Verbal: Regra geral de concordância do sujeito simples e composto", "✍️ Concordância Verbal: Casos com verbos impessoais (Haver/Fazer) e partícula apassivadora \"se\""] },
        morning2: { subject: "Redação", topics: ["📝 Redação Nota Máxima: O uso de vocabulário preciso e culto", "📝 Prática de revisão de texto: Correção gramatical e estilística na folha oficial"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Gramática Aplicada: Verbos irregulares de uso frequente em espanhol"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 10 (UFRGS Geral)", "🔄 Revisão semanal: Vertebrados, PG e Conservação de Energia"] }
      }
    }
  },
  {
    week: 13,
    dates: "24/Ago - 30/Ago",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🔗 Embriologia: Fases iniciais do desenvolvimento - Mórula, Blástula, Gástrula e Nêurula", "🔗 Anexos embrionários (Âmnio, Cório, Alantoide, Saco vitelínico e Placenta) e organogênese"] },
        afternoon: { subject: "Matemática", topics: ["🔣 Função Exponencial: Expressão algébrica, gráficos, propriedades e equações exponenciais"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Concordância Nominal: Regras básicas e concordância de termos como \"anexo\", \"meio\", \"bastante\"", "📖 Pontuação: Regras de uso da vírgula no período simples (Vocativo, aposto, adjuntos deslocados)"] },
        morning2: { subject: "Literatura", topics: ["🎭 Machado de Assis: O conto machadiano (Análise do livro \"Várias Histórias\")", "🎭 Naturalismo no Brasil: O determinismo cientificista e a análise do cortiço"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🧮 Massa Atômica, Massa Molecular, Conceito de Mol e Massa Molar", "🧮 Determinação de Fórmulas Percentuais e Mínimas"] },
        afternoon: { subject: "Geografia", topics: ["☁️ Dinâmica Atmosférica: Ventos globais (Alísios/Contra-alísios) e Massas de ar atuantes no Brasil", "☁️ ⭐ Massas de Ar no Rio Grande do Sul: Ação da Polar Atlântica (mPa)"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🔗 Reprodução Humana: Gametogênese (Espermatogênese e Ovulogênese) e ciclo menstrual feminino"] },
        afternoon: { subject: "História", topics: ["👑 A Revolução Francesa: Causas, fases (Assembleia, Convenção, Diretório) e Era Napoleônica", "🛠️ A Primeira Revolução Industrial na Inglaterra: O carvão, o vapor, as fábricas e o trabalho assalariado"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Pontuação: Uso da vírgula no período composto (Orações coordenadas, adjetivas e adverbiais deslocadas)", "✍️ Ponto e vírgula, dois pontos, travessão e parênteses"] },
        morning2: { subject: "Redação", topics: ["📝 O rascunho inteligente: Divisão do tempo de prova entre planejamento, escrita e revisão", "📝 Redação de Treino 05: Tema sobre ética e tecnologia"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Gramática Aplicada: Preposições e conjunções básicas (Uso correto de y/e, o/u)"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 11 (UFRGS Completo)", "🔄 Revisão semanal: Embriologia, Massa Molar e Exp. e Log"] }
      }
    }
  },
  {
    week: 14,
    dates: "31/Ago - 06/Set",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🔗 Hereditariedade: Conceitos básicos - Gene, alelo, genótipo, fenótipo, homozigoto, heterozigoto", "🔗 Primeira Lei de Mendel: Monohibridismo, Cruzamento-teste, Codominância e Ausência de Dominância"] },
        afternoon: { subject: "Matemática", topics: ["🔣 Logaritmo: Definição, condições de existência e propriedades operatórias", "🔣 Função Logarítmica: Gráficos, equações e inequações logarítmicas"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Semântica: Processos de significação lexical, denotação e conotação", "📖 Relações de sentido: Sinonímia, antonímia, homonímia, paronímia"] },
        morning2: { subject: "Literatura", topics: ["🎭 Aluísio Azevedo: Análise aprofundada de \"O Cortiço\" (Leitura Obrigatória)", "🎭 Raul Pompéia: O Realismo impressionista em \"O Ateneu\""] },
        afternoon: { subject: "Física", topics: ["🔧 Máquinas simples: Alavancas, roldanas e plano inclinado como multiplicadores de força", "💧 Hidrostática: Massa específica, densidade e conceito de Pressão"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🧮 Cálculos Estequiométricos: Relações de massa, mol e volume nas condições normais (CNTP)", "🧮 Estequiometria simples: Passos fundamentais para a resolução"] },
        afternoon: { subject: "Geografia", topics: ["☁️ Tipos de Clima do Mundo e do Brasil: Classificação de Köppen", "☁️ ⭐ Clima do Rio Grande do Sul: Subtropical Úmido (características e amplitude térmica)"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🔗 Hereditariedade: Genealogias (Heredogramas), probabilidade aplicada à genética (Regras do \"e\" e \"ou\")"] },
        afternoon: { subject: "História", topics: ["🛠️ Consequências Sociais da Industrialização: Surgimento do proletariado urbano e movimentos operários", "🛠️ Associativismo, Sindicatos, Ludismo e Cartismo na Europa do século XIX"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Semântica textual: Deslocamentos de sentido e ambiguidade no texto", "✍️ Figuras de linguagem de base semântica (Metáfora, metonímia, antítese)"] },
        morning2: { subject: "Redação", topics: ["📝 A estrutura da argumentação contra-intuitiva: Surpreendendo a banca corretora da UFRGS", "📝 Análise de temas filosóficos anteriores da UFRGS"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Gramática Aplicada: Advérbios e construções adverbiais contextuais"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 12 (UFRGS Exatas)", "🔄 Revisão semanal: 1ª Lei de Mendel, Logaritmos e Hidrostática"] }
      }
    }
  },
  {
    week: 15,
    dates: "07/Set - 13/Set",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🔗 Genética: Grupos sanguíneos - Sistemas ABO (Polialelia), fator Rh e Eritroblastose Fetal", "🔗 Segunda Lei de Mendel: Diibridismo e a segregação independente"] },
        afternoon: { subject: "Matemática", topics: ["✖️ Polinômios: Grau, coeficientes, operações de adição, subtração, multiplicação e divisão (Método da Chave e Briot-Ruffini)"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Semântica sintática: Relações de sentido nos enunciados e entre enunciados", "📖 Coesão referencial por substituição e elipse"] },
        morning2: { subject: "Literatura", topics: ["🎭 Parnasianismo no Brasil: Estética da arte pela arte, Olavo Bilac", "🎭 Simbolismo no Brasil: A poesia mística de Cruz e Sousa e Alphonsus de Guimaraens"] },
        afternoon: { subject: "Física", topics: ["💧 Hidrostática: Variação da pressão com a profundidade (Lei de Stevin)", "💧 Teorema de Pascal e aplicações (Prensa hidráulica) e Princípio de Arquimedes (Empuxo)"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🧮 Estequiometria com Reagente Limitante e em Excesso", "🧮 Estequiometria com Grau de Pureza de reagentes e Rendimento de reações"] },
        afternoon: { subject: "Geografia", topics: ["🌱 Grandes Formações Vegetais Mundiais (Florestas, Tundra, Taiga, Savanas)", "🌱 Cobertura Vegetal Original do Brasil (Domínios Morfoclimáticos de Ab'Saber)"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🔗 Genética de populações: Equilíbrio de Hardy-Weinberg (Fórmulas e cálculos)"] },
        afternoon: { subject: "História", topics: ["🌎 O processo de Emancipação Política na América Latina: Simon Bolívar, San Martín e caudilhismo", "🌎 Diferenças nos processos de independência da América espanhola e portuguesa"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Coesão sequencial e articuladores textuais de tempo, espaço e lógica", "✍️ Variação Linguística: Variações regionais, históricas e de registro"] },
        morning2: { subject: "Redação", topics: ["📝 Organização de repertório voltado para temas estéticos e artísticos", "📝 Redação de Treino 06: Tema filosófico"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Questões de Compreensão: Identificação do conteúdo, implícitos e pressupostos"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 13 (UFRGS Linguagens)", "🔄 Revisão semanal: Sistemas Sanguíneos, Polinômios e Estequiometria Avançada"] }
      }
    }
  },
  {
    week: 16,
    dates: "14/Set - 20/Set",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🔗 Evolução: Teorias clássicas - Lamarckismo vs Darwinismo (Seleção Natural)", "🔗 Neodarwinismo (Teoria Sintética da Evolução): Mutações, recombinação genética e especiação"] },
        afternoon: { subject: "Matemática", topics: ["✖️ Equações Algébricas: Definição, propriedades das raízes (Teorema Fundamental da Álgebra)", "✖️ Relações de Girard para equações de 2º, 3º e 4º graus"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Análise de textos mistos (Texto verbal e não-verbal, charges, infográficos)", "📖 Funcionamento social da língua: Registro formal, coloquial e gírias"] },
        morning2: { subject: "Literatura", topics: ["🎭 Literatura no Rio Grande do Sul: O Partenon Literário e a formação cultural gaúcha", "🎭 Início do Século XX: Euclides da Cunha (Os Sertões - Estudo estilístico e temático)"] },
        afternoon: { subject: "Física", topics: ["🔥 Termodinâmica: Temperatura, escalas termométricas (Kelvin e Celsius) e a Lei Zero", "🔥 Calor como energia em trânsito e processos de Transmissão de calor (Condução, Convecção, Irradiação)"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["💧 Compostos Inorgânicos: Processos de Ionização (Ácidos) e Dissociação Iônica (Bases e Sais)", "💧 Ácidos e Bases de Arrhenius: Conceitos, classificações, nomenclatura e propriedades"] },
        afternoon: { subject: "Geografia", topics: ["🌱 ⭐ Vegetação do Rio Grande do Sul: A dicotomia entre Pampa (Campos) e Mata Atlântica (Mata de Araucárias)", "💧 Hidrografia: Ciclo hidrológico global e Dinâmica fluvial (Regime de rios, bacias)"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🔗 Evolução: Evidências da evolução (Homologia, Analogia, Órgãos Vestigiais e Fósseis)"] },
        afternoon: { subject: "História", topics: ["🌍 Os Nacionalismos do Século XIX: Unificação da Itália e Unificação da Alemanha", "🌍 O Imperialismo e Neocolonialismo na África e na Ásia: Partilha da África e Darwinismo Social"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Correção gramatical geral: Uso de \"onde\" vs \"aonde\", \"há\" vs \"a\", \"mal\" vs \"mau\"", "✍️ Estudo de vícios de linguagem e sua correção no texto padrão"] },
        morning2: { subject: "Redação", topics: ["📝 Análise estilística da redação: Uso correto do gerúndio e de termos abstratos", "📝 Exercício de reescrita de parágrafos de redações anteriores"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Questões de Vocabulário: Paráfrases e equivalências textuais específicas"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 14 (UFRGS Geral)", "🔄 Revisão semanal: Evolução, Termodinâmica Inicial e Equações Algébricas"] }
      }
    }
  },
  {
    week: 17,
    dates: "21/Set - 27/Set",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🌍 Ecologia: Conceitos ecológicos básicos (População, comunidade, ecossistema, habitat, nicho ecológico)", "🌍 Fluxo de energia nos ecossistemas: Produtores, consumidores, decompositores, pirâmides ecológicas"] },
        afternoon: { subject: "Matemática", topics: ["🔺 Trigonometria: Arcos e ângulos (Graus e radianos), Ciclo trigonométrico e simetrias", "🔺 Relações Trigonométricas no Triângulo Retângulo: Seno, cosseno e tangente"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Sintaxe: Oração sem sujeito e sujeito indeterminado no contexto", "📖 Regência dos verbos aspirar, assistir, visar, querer, preferir e implicar (Essencial UFRGS!)"] },
        morning2: { subject: "Literatura", topics: ["🎭 Início do Século XX: Augusto dos Anjos (Eu - estética pós-simbolista/cientificista)", "🎭 Narrativa pré-modernista: Lima Barreto (Triste Fim de Policarpo Quaresma)"] },
        afternoon: { subject: "Física", topics: ["🔥 Termodinâmica: Dilatação térmica de sólidos e líquidos", "🔥 Calor específico, capacidade térmica e calor latente em mudanças de fase"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["💧 Compostos Inorgânicos: Sais e Óxidos (Classificações e nomenclatura sistemática)", "💧 Teorias Ácido-Base modernas: Brönsted-Lowry (Pares conjugados) e Lewis (Pares de elétrons)"] },
        afternoon: { subject: "Geografia", topics: ["💧 Bacias Hidrográficas do Brasil (Amazônica, Tocantins-Araguaia, São Francisco, Platina)", "💧 ⭐ Hidrografia do Rio Grande do Sul: Região Hidrográfica do Uruguai e do Guaíba"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🌍 Teias e Cadeias alimentares e Bioacumulação/Magnificação trófica nos ecossistemas"] },
        afternoon: { subject: "História", topics: ["⚔️ A Primeira Guerra Mundial (1914-1918): Causas, blocos, fases e o Tratado de Versalhes", "☭ A Revolução de Outubro de 1917 na Rússia: Bolcheviques, mencheviques, tese de abril e URSS"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Estudo detalhado das conjunções subordinativas integrantes vs pronomes relativos", "✍️ Flexão verbal de imperativo e formas de polidez"] },
        morning2: { subject: "Redação", topics: ["📝 Proposta de Intervenção ou Solução Reflexiva: Como finalizar sem o engessamento do ENEM", "📝 Redação de Treino 07: Tema ético/filosófico contemporâneo"] },
        afternoon: { topics: ["🌍 Questões de Gramática: Verbos de mudança e alternâncias vocálicas em espanhol"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 15 (UFRGS Matemática e Ciências da Natureza)", "🔄 Revisão semanal: Cadeias Alimentares, Ciclo Trigonométrico e Calorimetria"] }
      }
    }
  },
  {
    week: 18,
    dates: "28/Set - 04/Out",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🌍 Ecologia: Dinâmica de comunidades - Relações ecológicas intraespecíficas (Sociedades, colônias)", "🌍 Relações ecológicas interespecíficas harmônicas e desarmônicas (Predatismo, parasitismo, mutualismo, etc.)"] },
        afternoon: { subject: "Matemática", topics: ["🔺 Funções Trigonométricas circulares (y=sin(x), y=cos(x), y=tan(x)): Gráficos, domínio e periodicidade", "🔺 Identidades Trigonométricas fundamentais e fórmulas de adição/subtração de arcos"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Concordância da palavra \"bastante\", \"meio\", \"alerta\", \"menos\", \"só\"", "📖 Crase diante de nomes de cidades, pronomes possessivos e locuções adverbiais femininas"] },
        morning2: { subject: "Literatura", topics: ["🎭 Pré-Modernismo Regionalista: Monteiro Lobato e a crítica ao caboclo", "🎭 ⭐ Simões Lopes Neto: Contos Gauchescos e Lendas do Sul (Estudo de linguagem e tradição gaúcha)"] },
        afternoon: { subject: "Física", topics: ["🔥 Gás ideal e a lei dos gases ideais (Equação de Clapeyron)", "🔥 Transformações Termodinâmicas (Isobárica, Isocórica, Isotérmica, Adiabática)"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🔥 Equações Químicas: Representação de reações e ajuste de coeficientes por balanço de massas", "🔥 Reações de Oxirredução: Determinação de NOX, agentes oxidantes e redutores"] },
        afternoon: { subject: "Geografia", topics: ["⚠️ Problemas Ambientais Globais: Degradação da Camada de Ozônio e Chuva Ácida", "⚠️ Problemas Ambientais no Brasil e RS: Arenização no sudoeste do RS vs desertificação global"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🌍 Dinâmica de Populações Ecológicas: Curvas de crescimento, potencial biótico e resistência ambiental"] },
        afternoon: { subject: "História", topics: ["📉 O período entre-guerras: A Grande Depressão e a crise econômica de 1929", "🇩🇪 A ascensão dos Regimes Nazi-Fascistas na Europa (Hitler na Alemanha e Mussolini na Itália)"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Ortografia e Acentuação gráfica: O novo acordo ortográfico e regras de acentuação", "✍️ Uso de hífen em prefixos compostos e palavras de base grega"] },
        morning2: { subject: "Redação", topics: ["📝 Exercício de velocidade: Como redigir a versão final direto a limpo a partir de tópicos estruturados", "📝 Redação de Treino 08: Tema existencial UFRGS"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Questões de Compreensão: Análise de conectores e sua função no encadeamento lógico"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 16 (UFRGS Ciências Humanas)", "🔄 Revisão semanal: Relações Ecológicas, Funções Trigonométricas e Gases"] }
      }
    }
  },
  {
    week: 19,
    dates: "05/Out - 11/Out",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🌍 Ecologia: Sucessão ecológica (Ecésis, sere, clímax) e características gerais dos Biomas Mundiais", "🌍 Biomas Brasileiros: Floresta Amazônica, Cerrado, Mata Atlântica, Caatinga, Pantanal e Pampa"] },
        afternoon: { subject: "Matemática", topics: ["🔺 Resolução de Triângulos quaisquer: Lei dos Senos e Lei dos Cossenos", "📐 Geometria Euclidiana Plana: Polígonos, relações de congruência e semelhança"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Pontuação estilística: O uso das aspas para ironia e citação, travessões duplos", "📖 Concordância atrativa nos casos especiais de sujeito composto pós-posto"] },
        morning2: { subject: "Literatura", topics: ["🎭 Modernismo: A Semana de Arte Moderna de 1922 e as Vanguardas Europeias (Futurismo, Cubismo, Surrealismo)", "🎭 Mário de Andrade: Pauliceia Desvairada e Macunaíma"] },
        afternoon: { subject: "Física", topics: ["🔥 Primeira Lei da Termodinâmica: Energia interna, calor e trabalho termodinâmico", "🔥 Máquinas térmicas (Ciclo de Carnot) e a Segunda Lei da Termodinâmica"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🔥 Reações de Síntese, Análise, Simples Troca e Dupla Troca: Previsão e produtos formados", "🔥 Energia Térmica em Reações Químicas: Calor de reação e variação de entalpia (Endo e Exotérmicas)"] },
        afternoon: { subject: "Geografia", topics: ["⚠️ Mudanças Climáticas globais: Efeito Estufa e o papel do IPCC", "⚠️ Acordos Globais Ambientais: Protocolo de Kyoto, Acordo de Paris, legislação ambiental brasileira"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🌍 ⭐ O Bioma Pampa no Rio Grande do Sul: Características de vegetação, clima, biodiversidade e ameaças"] },
        afternoon: { subject: "História", topics: ["⚔️ A Segunda Guerra Mundial (1939-1945): Causas, o Holocausto, as frentes de batalha e o pós-guerra", "🌍 O mundo sob a Bipolaridade (Guerra Fria): A divisão da Alemanha, a corrida armamentista e espacial"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Morfossintaxe do \"se\" como partícula de indeterminação do sujeito, apassivadora, conjunção", "✍️ Valores expressivos das classes de palavras no texto literário"] },
        morning2: { subject: "Redação", topics: ["📝 Como elaborar paráfrases produtivas de sociólogos contemporâneos", "📝 Redação de Treino 09: Tema centrado em arte/cultura contemporânea"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Questões de Vocabulário: Falsos amigos (Heterossemânticos e heterotônicos)"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 17 (UFRGS Linguagens e Exatas)", "🔄 Revisão semanal: Biomas, 1ª e 2ª Leis da Termo e Leis de Seno/Cosseno"] }
      }
    }
  },
  {
    week: 20,
    dates: "12/Out - 18/Out",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🌍 Ciclos Biogeoquímicos nos Ecossistemas: Ciclo da Água, Ciclo do Carbono e Ciclo do Oxigênio", "🌍 Ciclo do Nitrogênio detalhado (Fixação, Nitrificação, Desnitrificação) e importância agrícola"] },
        afternoon: { subject: "Matemática", topics: ["📐 Geometria Plana: Áreas e perímetros de triângulos, quadriláteros e círculos", "📐 Relações Métricas no Triângulo Retângulo e polígonos regulares inscritos"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Equivalência entre períodos subordinados adverbiais e preposições", "📖 Regência de verbos de regência múltipla (Esquecer/Lembrar)"] },
        morning2: { subject: "Literatura", topics: ["🎭 Fernando Pessoa: O ortônimo e seus principais heterônimos (Álvaro de Campos, Alberto Caeiro, Ricardo Reis)", "🎭 Oswald de Andrade: Manifesto Antropófago e poesia pau-brasil"] },
        afternoon: { subject: "Física", topics: ["🔥 Entropia, degradação de energia e teoria cinética dos gases", "🌊 Ondas: Movimento Harmônico Simples (MHS), força restauradora e pêndulo simples"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🔥 Fatores que influem na variação de entalpia (Temperatura, estado físico, alotropia)", "🔥 Cálculos de Variação de Entalpia: Lei de Hess, Entalpias de Formação e de Ligação"] },
        afternoon: { subject: "Geografia", topics: ["🌎 A Organização do Espaço Mundial no Pós-Guerra Fria: A Nova Ordem Mundial", "🌎 A globalização econômica e o papel dos Blocos Econômicos mundiais (UE, Mercosul, USMCA)"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🌍 Impactos Ambientais: Eutrofização, Chuva Ácida, Introdução de espécies exóticas e perda da biodiversidade"] },
        afternoon: { subject: "História", topics: ["🌍 O processo de Descolonização Afro-Asiática e o surgimento do Terceiro Mundo", "🌍 Ditaduras Militares na América Latina nas décadas de 60 a 80: Chile, Argentina, Uruguai"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Sintaxe de concordância com termos partitivos e percentuais no texto", "✍️ Semântica: Polissemia e homonímia estilística no vestibular UFRGS"] },
        morning2: { subject: "Redação", topics: ["📝 O checklist final de autocorreção de redação na mesa do vestibular", "📝 Redação de Treino 10: Tema político/social nacional"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Gramática Aplicada: Uso correto de heterogenéricos e heterotônicos"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 18 (UFRGS Geral e Redação)", "🔄 Revisão semanal: Ciclos Biogeoquímicos, Áreas de Geometria e Lei de Hess"] }
      }
    }
  },
  {
    week: 21,
    dates: "19/Out - 25/Out",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🧬 Biotecnologia Aplicada: DNA Recombinante, Clonagem, Transgênicos, PCR e Células-tronco", "🧬 Engenharia Genética e discussões ético-sociais (Essencial no vestibular)"] },
        afternoon: { subject: "Matemática", topics: ["🔶 Geometria Espacial: Poliedros regulares (Teorema de Euler)", "🔶 Prismas, Pirâmides e Sólidos de Revolução (Cilindro, Cone, Esfera): Áreas de superfície e volume"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Equivalência e transformação de voz ativa para passiva e vice-versa", "📖 Funções do \"que\" e do \"se\" resumidas (Revisão expressa)"] },
        morning2: { subject: "Literatura", topics: ["🎭 Modernismo no Rio Grande do Sul: Grupo da Revista Madrugada", "🎭 Romance de 30 no Brasil: Graciliano Ramos (Vidas Secas), Jorge Amado (Capitães da Areia)"] },
        afternoon: { subject: "Física", topics: ["🌊 Ondas: Ondas transversais e longitudinais, velocidade de propagação, frequência, período e comprimento de onda", "🌊 Fenômenos ondulatórios: Reflexão, Refração, Difração, Interferência, Polarização e Ressonância"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["⏳ Velocidade das Reações: Teoria das Colisões, Energia de ativação e Complexo Ativado", "⏳ Fatores que afetam a velocidade de reação e Lei da Velocidade (Guldberg-Waage)"] },
        afternoon: { subject: "Geografia", topics: ["🌎 O papel geopolítico do Brasil no Mercosul e na América do Sul", "🌎 Grandes Focos de Tensão no Mundo Atual: Conflitos no Oriente Médio e disputas na Ucrânia/Europa"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🧬 Doenças Tropicais Negligenciadas no Brasil e a saúde pública: Dengue, Febre Amarela e Zika"] },
        afternoon: { subject: "História", topics: ["🇧🇷 Brasil Colônia: A ocupação territorial, o Tratado de Tordesilhas e a delimitação das fronteiras platinas", "🇧🇷 Brasil Império: A Guerra dos Farrapos ⭐ (Causas econômicas, líderes e consequências para o RS)"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Resolução de Questões de Português UFRGS comentadas", "✍️ Análise e revisão estilística expressa"] },
        morning2: { subject: "Redação", topics: ["📝 Treino expresso de desenvolvimento sob pressão de tempo", "📝 Redação de Treino 11: Tema de filosofia da arte"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Resolução de Provas Anteriores UFRGS de Língua Estrangeira"] }
      },
      Saturday: {
        custom: { subject: "Simulado e Revisão", topics: ["📝 Simulado 19 (UFRGS Completo)", "🔄 Revisão semanal: Biotecnologia, Volumes Espaciais e Cinética Química"] }
      }
    }
  },
  {
    week: 22,
    dates: "26/Out - 31/Out",
    days: {
      Monday: {
        morning: { subject: "Biologia", topics: ["🧬 Revisão Geral Biologia: Citologia e Genética", "🧬 Revisão Geral Biologia: Fisiologia e Ecologia"] },
        afternoon: { subject: "Matemática", topics: ["➖ Geometria Analítica Plana: Ponto, Reta, Circunferência e Cônicas (Parábola, Elipse, Hipérbole)", "🔲 Matrizes, Determinantes e Sistemas Lineares (Resolução e classificação)"] }
      },
      Tuesday: {
        morning1: { subject: "Português", topics: ["📖 Revisão Geral: Concordância, Regência, Crase e Sintaxe do período composto", "📖 Resolução de simulado de português UFRGS 2026"] },
        morning2: { subject: "Literatura", topics: ["🎭 Geração de 30 no Rio Grande do Sul: Érico Veríssimo (O Tempo e o Vento) e Mario Quintana", "🎭 Clarice Lispector: Análise literária e resumos de contos recomendados"] },
        afternoon: { subject: "Física", topics: ["⚙️ Eletrostática: Carga elétrica, Lei de Coulomb e Campo elétrico", "⚙️ Eletrodinâmica: Corrente elétrica, Leis de Ohm, Resistores e circuitos elétricos simples"] }
      },
      Wednesday: {
        morning: { subject: "Química", topics: ["🔁 Equilíbrio Químico (Kc, Kp) e Equilíbrio Iônico (pH, pOH)", "⚡ Eletroquímica: Pilhas, DDP e Eletrólise (Leis de Faraday)"] },
        afternoon: { subject: "Geografia", topics: ["🌎 Dinâmica da População e Urbanização no Brasil e RS", "🌎 Agropecuária, Estrutura Fundiária e Reforma Agrária no Brasil e RS"] }
      },
      Thursday: {
        morning: { subject: "Biologia", topics: ["🧬 Fechamento Geral de Biologia UFRGS"] },
        afternoon: { subject: "História", topics: ["🇧🇷 Brasil República: O PRR no Rio Grande do Sul ⭐ (Castilhismo e Borges de Medeiros)", "🇧🇷 Período de Getúlio Vargas e Ditadura Militar no Brasil (resistência e repressão)"] }
      },
      Friday: {
        morning1: { subject: "Português", topics: ["✍️ Revisão Expressa das regras de vírgula e regência verbal da banca", "✍️ Dicas finais de Português e Literatura"] },
        morning2: { subject: "Redação", topics: ["📝 Dicas finais e estrutura curinga para Redação UFRGS", "📝 Redação de Treino 12: Último ensaio de redação"] },
        afternoon: { subject: "Espanhol", topics: ["🌍 Revisão das principais armadilhas vocabulares em espanhol"] }
      },
      Saturday: {
        custom: { subject: "Simulado de Encerramento", topics: ["📝 Simulado Geral MedUFRGS 2026: Consolidação Final de Estudos!", "🔄 Planejamento de revisões leves até a data oficial da prova"] }
      }
    }
  }
];
