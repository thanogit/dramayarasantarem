export const pageIntro =
  "Se a gente decidiu pela cannabis na consulta, o próximo passo é se associar. Eu trabalho com duas associações, a APEPI e a ABRACE. As duas pedem receita. Aqui está o caminho para quem já saiu da consulta com a receita na mão."

export const callout =
  "Ainda não tem receita? A associação não substitui a consulta. Agende a sua."

export const associations = [
  {
    name: "APEPI",
    href: "https://apepi.org",
    intro:
      "Associação de Apoio à Pesquisa e Pacientes de Cannabis Medicinal, no Rio de Janeiro. Produz óleos de cannabis no Brasil e fornece aos associados. Quem já tem receita válida não precisa passar pela consulta da própria APEPI.",
    steps: [
      {
        body: "Associar-se: escolher o plano, preencher o cadastro e enviar documento com foto e comprovante de residência.",
        href: "https://associado.apepi.org/planos",
      },
      {
        body: "Na área do associado, abrir “Já tem uma receita médica?” e enviar a receita, com o óleo que está escrito nela.",
      },
      {
        body: "Depois da validação, pedir o óleo por lá, seguindo a receita. Pelo guia da APEPI, a receita vale até 6 meses.",
      },
    ],
  },
  {
    name: "ABRACE",
    href: "https://abraceesperanca.org.br/",
    intro:
      "Associação Brasileira de Apoio Cannabis Esperança, em João Pessoa. Associação sem fins lucrativos. Desde 2017 tem autorização da Justiça para cultivar e fornecer derivados de cannabis aos associados, sempre com receita.",
    steps: [
      {
        body: "Separar a receita, o laudo com o CID e um documento com foto. Se outra pessoa fizer o cadastro, o documento dela também entra.",
      },
      {
        body: "Enviar o cadastro no formulário da associação.",
        href: "https://abraceesperanca.org.br/cadastro-de-pacientes/",
      },
      {
        body: "Esperar até 5 dias úteis. Se faltar algo, a associação escreve no e-mail.",
      },
      {
        body: "Pagar a taxa de associação e entrar com o login que eles enviam.",
      },
      {
        body: "Fazer o pedido de acordo com a receita. O produto não sai sozinho. Pelo site da ABRACE, receita e laudo valem 1 ano, salvo se a médica tiver escrito um prazo menor.",
      },
    ],
  },
]
