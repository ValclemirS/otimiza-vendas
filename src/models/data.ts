import type { Planilha, Bonus, StackItem, Depoimento, Faq } from "./types";

export const PRICE = {
  now: "29,90",
  terms: "pagamento único, sem mensalidade",
} as const;

export const PLANILHAS: Planilha[] = [
  { id: "01", tag: "Estoque",        name: "Gestão de Estoque",       desc: "Entradas, saídas e saldo calculados sozinhos. Alertas de estoque mínimo pra você nunca mais perder venda por falta de produto.", images: [
    "/assets/estoque/dashboard.webp",
    "/assets/estoque/indicadores.webp",
    "/assets/estoque/movimentacoes.webp",
    "/assets/estoque/compras.webp",
    "/assets/estoque/produtos.webp",
  ] },
  { id: "02", tag: "Financeiro", name: "Controle Financeiro", desc: "Controle receitas, despesas, investimentos e metas financeiras em um painel completo e fácil de usar.", images: [
    "/assets/controle-financeiro/painel.webp",
    "/assets/controle-financeiro/orcamento.webp",
    "/assets/controle-financeiro/projecao.webp",
    "/assets/controle-financeiro/relatorios.webp",
    "/assets/controle-financeiro/metas.webp",
  ] },
  { id: "03", tag: "MEI", name: "Gestão de MEI", desc: "Registre vendas e despesas e veja lucro, caixa, clientes e estoque em um só painel. Já traz o novo limite de R$ 110 mil para 2027, a Reforma Tributária explicada para o MEI e a simulação de imposto por NCM.", images: [
    "/assets/controle-mei/dashboard.webp",
    "/assets/controle-mei/entradas.webp",
    "/assets/controle-mei/fluxo.webp",
    "/assets/controle-mei/vendas.webp",
    "/assets/controle-mei/reforma.webp",
    "/assets/controle-mei/imposto-ncm.webp",
  ] },
  { id: "04", tag: "Organização", name: "Gestão Pessoal", desc: "Organize tarefas, hábitos, metas e compromissos em um único painel para ter mais foco e produtividade.", images: [
    "/assets/gestao-pessoal/dashboard.webp",
    "/assets/gestao-pessoal/habitos.webp",
    "/assets/gestao-pessoal/planejamento.webp",
    "/assets/gestao-pessoal/metas.webp",
    "/assets/gestao-pessoal/roda-da-vida.webp",
  ] },
  { id: "05", tag: "Estudo", name: "Planejamento de Estudos", desc: "Organize sua rotina, acompanhe seu desempenho e alcance suas metas com um método de estudos eficiente.", images: [
    "/assets/estudo/dashboard.webp",
    "/assets/estudo/plano-da-prova.webp",
    "/assets/estudo/revisoes.webp",
    "/assets/estudo/edital.webp",
    "/assets/estudo/registro.webp",
  ] },
  { id: "06", tag: "Metas", name: "Planejamento de Metas", desc: "Defina metas, acompanhe hábitos e organize sua rotina pra crescer com consistência.", images: [
    "/assets/metas/painel.webp",
    "/assets/metas/habitos.webp",
    "/assets/metas/semana.webp",
    "/assets/metas/roda-da-vida.webp",
    "/assets/metas/gamificacao.webp",
  ] },
  { id: "07", tag: "Treino e dieta", name: "Treino e Dieta", desc: "Organize sua rotina fitness, acompanhe metas e evolua com dados claros e indicadores inteligentes.", images: [
    "/assets/treino-e-dieta/dashboard.webp",
    "/assets/treino-e-dieta/historico.webp",
    "/assets/treino-e-dieta/cargas.webp",
    "/assets/treino-e-dieta/estatisticas.webp",
    "/assets/treino-e-dieta/plano-treino.webp",
  ] },
];

export const BONUS: Bonus[] = [
  { name: "Ebook Gestão Total", file: "Gestão Total.pdf", sub: "Rotina, finanças e metas", desc: "Um guia para organizar rotina, finanças, metas e estudos usando as planilhas do pack.", image: "/assets/ebooks/gestao-total.webp" },
  { name: "Ebook Claude + Excel", file: "Claude + Excel.pdf", sub: "Guia de IA nas planilhas", desc: "Da instalação aos prompts prontos: como usar inteligência artificial para trabalhar com planilhas.", image: "/assets/ebooks/claude.webp" },
  { name: "Inglês com Otimiza++", file: "Inglês com Otimiza++.xlsx", sub: "Planilha para estudar inglês", desc: "Treino diário com correção automática, 200 palavras já cadastradas e desafio de 30 dias.", image: "/assets/ingles/ingles.webp" },
];

export const VALOR_STACK: StackItem[] = [
  { label: "7 planilhas profissionais" },
  ...BONUS.map((b) => ({ label: b.name, bonus: true })),
  { label: "Atualizações + acesso vitalício" },
];

export const DEPOIMENTOS: Depoimento[] = [
  { text: "Eu controlava tudo no caderno e vivia esquecendo de cobrar cliente. Agora vejo o caixa do mês inteiro em segundos.", author: "Js Santos", role: "Loja de roupas" },
  { text: "A planilha de precificação me mostrou que eu vendia 3 produtos no prejuízo. Sozinha já pagou o pack.",               author: "Ds silva", role: "Confeitaria" },
  { text: "Simples de usar até pra quem não entende de Excel. Coloquei meu estoque todo em um dia.",                            author: "Fp carmoso", role: "Distribuidora" },
];

export const FAQS: Faq[] = [
  { q: "Como eu recebo as planilhas?",          a: "Assim que o pagamento é aprovado, o acesso é enviado para o e-mail informado na compra. No Pix e no cartão, a aprovação costuma sair na hora; no boleto, é preciso aguardar a compensação. Se não encontrar o e-mail, confira também a caixa de spam." },
  { q: "Funciona no Excel e no Google Sheets?", a: "Sim. As planilhas funcionam no Microsoft Excel e no Google Sheets (Planilhas Google)." },
  { q: "Preciso saber mexer em Excel?",         a: "Não. Tudo já vem pronto, com as fórmulas configuradas. É só preencher os campos indicados em cada planilha." },
  { q: "Funciona no celular?",                  a: "Sim, dá pra consultar e fazer lançamentos simples pelo app do Google Sheets ou do Excel. Pra configurar e ver os painéis completos, recomendamos usar o computador." },
  { q: "Os bônus são pagos?",                   a: "Não. Os 2 e-books e a planilha de inglês são grátis pra quem compra o pack agora. São bônus por tempo limitado." },
  { q: "Tenho garantia?",                       a: "Sim. São 7 dias de garantia incondicional. Se não gostar, devolvemos 100% do seu dinheiro." },
];
