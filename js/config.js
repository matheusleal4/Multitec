/* ==========================================================
   FULANS · CONFIGURAÇÃO DO SITE
   Edite aqui os dados da loja. Não precisa mexer no HTML.
   Salve o arquivo e atualize a página para ver a mudança.
   ========================================================== */

window.FULANS_CONFIG = {

  // ---- Contato -------------------------------------------------
  // WhatsApp: só números, com 55 + DDD + número. Ex.: "5571999999999"
  whatsapp: "5500000000000",
  // Como o telefone aparece escrito no site
  telefone: "(00) 00000-0000",
  // Instagram: só o usuário, sem o @
  instagram: "fulans",
  email: "contato@seuemail.com",
  endereco: "Rua Exemplo, 000 · Bairro · Cidade/UF",
  horario: "Seg a Sex · 9h às 18h  |  Sáb · 9h às 13h",

  // Mensagem usada nos botões gerais de WhatsApp
  mensagemPadrao: "Olá! Vim pelo site da FULANS e gostaria de um atendimento.",

  // ---- Opções do formulário "Agendar manutenção" ---------------
  equipamentos: [
    "Computador / PC",
    "Notebook",
    "Celular",
    "PlayStation / Xbox",
    "Placa-mãe (diagnóstico)",
    "Reparo de placa (terceirizado)",
    "Instalação de câmeras",
    "Outro"
  ],

  // ---- Planos --------------------------------------------------
  // ATENÇÃO: nomes, preços e benefícios abaixo são EXEMPLOS.
  // Troque pelos seus. Para um plano sem preço fixo use "Sob consulta".
  // "destaque: true" deixa o plano em evidência (use em apenas um).
  planos: [
    {
      nome: "Essencial",
      descricao: "Para manter o seu computador saudável.",
      preco: "R$ 49",
      periodo: "/mês",
      itens: [
        "1 equipamento",
        "Check-up preventivo a cada 3 meses",
        "Suporte pelo WhatsApp",
        "10% de desconto em reparos"
      ],
      botao: "Quero o Essencial"
    },
    {
      nome: "Plus",
      destaque: true,
      selo: "Mais escolhido",
      descricao: "Cuidado completo para casa e home office.",
      preco: "R$ 89",
      periodo: "/mês",
      itens: [
        "Até 3 equipamentos",
        "Limpeza interna e troca de pasta térmica",
        "Atendimento prioritário",
        "15% de desconto em reparos"
      ],
      botao: "Quero o Plus"
    },
    {
      nome: "Empresas",
      descricao: "Para lojas, escritórios e pequenos negócios.",
      preco: "Sob consulta",
      periodo: "",
      itens: [
        "Quantidade de máquinas sob medida",
        "Visitas programadas",
        "Câmeras de segurança e rede",
        "Contrato personalizado"
      ],
      botao: "Pedir proposta"
    }
  ]
};
