import type { Planilha, Bonus, StackItem, Depoimento, Faq } from "./types";

export const PRICE = {
  now: "29,90",
  terms: "pagamento único, sem mensalidade",
} as const;

export const PLANILHAS: Planilha[] = [
  { id: "01", tag: "Estoque",        name: "Gestão de Estoque",       desc: "Entradas, saídas e saldo calculados sozinhos. Alertas de estoque mínimo pra você nunca mais perder venda por falta de produto.", images: ["/assets/estoque/estoque.png"] },
  { id: "02", tag: "Financeiro", name: "Controle Financeiro", desc: "Controle receitas, despesas, investimentos e metas financeiras em um painel completo e fácil de usar.", images: ["/assets/controle-financeiro/controle-financeiro.png"] },
  { id: "03", tag: "MEI", name: "Gestão de MEI", desc: "Contas a pagar e a receber num só lugar. Saiba exatamente quanto entra, quanto sai e quanto sobra.", images: ["/assets/controle-mei/meicapa.jpeg"] },
  { id: "04", tag: "Organização", name: "Gestão Pessoal", desc: "Organize tarefas, hábitos, metas e compromissos em um único painel para ter mais foco e produtividade.", images: ["/assets/gestao-pessoal/gestao-capa.png"] },
  { id: "05", tag: "Estudo", name: "Planejamento de Estudos", desc: "Organize sua rotina, acompanhe seu desempenho e alcance suas metas com um método de estudos eficiente.", images: ["/assets/estudo/estudos.png"] },
  { id: "06", tag: "Metas", name: "Planejamento de Metas", desc: "Defina metas, acompanhe hábitos e organize sua rotina pra crescer com consistência.", images: ["/assets/metas/capa.jpeg"] },
  { id: "07", tag: "Treino e dieta", name: "Treino e Dieta", desc: "Organize sua rotina fitness, acompanhe metas e evolua com dados claros e indicadores inteligentes.", images: ["/assets/treino-e-dieta/treinocapa.jpeg"] },
];

export const BONUS: Bonus[] = [
  { name: "Ebook Gestão Total", file: "Gestão Total.pdf", sub: "Rotina, finanças e metas", desc: "Um guia para organizar rotina, finanças, metas e estudos usando as planilhas do pack.", image: "/assets/ebooks/gestao-total.jpeg" },
  { name: "Ebook Claude + Excel", file: "Claude + Excel.pdf", sub: "Guia de IA nas planilhas", desc: "Da instalação aos prompts prontos: como usar inteligência artificial para trabalhar com planilhas.", image: "/assets/ebooks/claude.jpeg" },
  { name: "Inglês com Otimiza++", file: "Inglês com Otimiza++.xlsx", sub: "Planilha para estudar inglês", desc: "Treino diário com correção automática, 200 palavras já cadastradas e desafio de 30 dias.", image: "/assets/ingles/ingles.png" },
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
  { q: "Como eu recebo as planilhas?",          a: "Acesso imediato. Assim que o pagamento é aprovado, você recebe o link de download por e-mail e na área de membros." },
  { q: "Funciona no Excel e no Google Sheets?", a: "Sim. As planilhas funcionam no Microsoft Excel e no Google Sheets (Planilhas Google)." },
  { q: "Preciso saber mexer em Excel?",         a: "Não. Tudo já vem pronto, com as fórmulas configuradas. É só preencher os campos indicados em cada planilha." },
  { q: "Funciona no celular?",                  a: "Sim. Dá pra abrir e editar pelo celular usando o app do Google Sheets ou do Excel." },
  { q: "Os bônus são pagos?",                   a: "Não. Os 2 e-books e a planilha de inglês são grátis pra quem compra o pack agora. São bônus por tempo limitado." },
  { q: "Tenho garantia?",                       a: "Sim. São 7 dias de garantia incondicional. Se não gostar, devolvemos 100% do seu dinheiro." },
];
