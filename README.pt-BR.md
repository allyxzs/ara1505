# ARA 1505 · Landlord Ledger

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1505 Landlord Ledger demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1505 logo" width="96" align="left">

**O mapa de aluguéis, atrasos, reparos e avisos do pequeno locador — num livro local só.**

O ARA 1505 recebe suas unidades com aluguel, valor pago, reparos (com urgência) e prazos de aviso, e devolve aluguel esperado × recebido, atrasos, custos de reparo, caixa líquido, taxa de recebimento e alertas por unidade. Tudo roda na sua máquina: sem conta, sem telemetria, sem rede externa, zero dependências (só biblioteca padrão do Node 22+).

<br clear="left">

![ARA 1505 interface](assets/print.png)

## O que faz

- **Mapa por unidade** — situação pago / parcial / não pago, saldo e custo de reparo de cada unidade.
- **Totais do mês** — esperado, recebido, atrasos, reparos, reparos urgentes e caixa líquido.
- **Alertas de atenção** — recebimento abaixo de 90%, reparos urgentes, avisos em até 30 dias, reparos acima de metade do recebido.
- **Página trilíngue** — interface completa em inglês (padrão), português e espanhol, com seletor EN/PT/ES visível e preferência salva em `localStorage`. O herói é a régua violeta do mapa de aluguéis; edite o JSON e rode de novo na hora.

![Gráfico gerado pelo próprio agent a partir da demo](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1505 demo
{
  "expectedRent": 6400,
  "receivedRent": 4850,
  "arrears": 1550,
  "repairCosts": 1020,
  "urgentRepairs": 240,
  "netCash": 3830,
  "collectionRate": 75.78,
  "unitCount": 4,
  "paidUnits": 2,
  "noticesSoon": 1,
  "flags": [
    "arrears_high",
    "urgent_repairs",
    "notice_soon"
  ],
  "rows": [
    {
      "unit": "Apt 101",
      "status": "paid",
      "rent": 1850,
      "paid": 1850,
      "balance": 0,
      "repairs": 0
    },
    {
      "unit": "Apt 102",
      "status": "partial",
      "rent": 1200,
      "paid": 600,
      "balance": 600,
      "repairs": 240
    },
    {
      "unit": "House B",
      "status": "paid",
      "rent": 2400,
      "paid": 2400,
      "balance": 0,
      "repairs": 780
    },
    {
      "unit": "Studio C",
      "status": "unpaid",
      "rent": 950,
      "paid": 0,
      "balance": 950,
      "repairs": 0
    }
  ]
}
```

## Como rodar

```console
./bin/ara1505 demo                     # demo offline determinística (dados fictícios)
./bin/ara1505 ledger exemplo/ledger.json       # analisa seu próprio arquivo JSON
./bin/ara1505 grafico assets/grafico.svg
./bin/ara1505 serve                    # http://127.0.0.1:15050
make check                           # testes + diff do gráfico + demo + exemplo
```
Requer Node 22+ (native type stripping). Zero dependências — só biblioteca padrão.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1505","porta":15050}`
- `GET /api/demo` → o resultado da demo determinística em JSON
- `POST /api/ledger` → envie o mesmo formato JSON de `exemplo/ledger.json` e receba a análise

## Testes

`make check` roda a suíte completa numa cópia limpa: cálculos do núcleo,
validação, demo determinística, diff byte a byte do gráfico, o arquivo de
exemplo e as checagens trilíngues (mesmo conjunto de chaves i18n em EN/PT/ES,
seletor visível, preferência salva, três READMEs linkados).

## Privacidade

Tudo roda na sua máquina. O servidor escuta só em
`127.0.0.1:15050`; não há conta, telemetria, CDN nem chamada de rede externa.
Seus números nunca saem do computador.

## Limites honestos

**Ressalva honesta: esta é uma ferramenta educacional de planejamento, não é aconselhamento jurídico e não substitui advogado, contador ou órgão oficial.** Não calcula multa, juros, índices de reajuste nem impostos, e não envia avisos ou cobranças. As regras de locação variam por contrato e jurisdição — confirme prazos e procedimentos com um profissional qualificado.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
