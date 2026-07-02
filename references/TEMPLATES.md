# Briefing Raio-X 360° · Guia de personalização dos slides

Os 17 slides em `ui_kits/decks/` são **templates editáveis** — cada um
pega texto direto no markup HTML. Quando esta skill for invocada para
um novo cliente, Claude deve **abrir cada arquivo, localizar os campos
abaixo e substituir** pelos valores do cliente atual.

> Trabalho do Claude (skill): para cada slide, copiar o arquivo HTML
> para uma pasta de saída, substituir os campos listados aqui, e ao
> final montar o deck completo (`deck_completo.html`) atualizando os
> caminhos dos slides.

---

## Campos GLOBAIS (em todos os slides)

| Onde aparece | Campo | Exemplo |
|---|---|---|
| `<span class="meta">…</span>` no footer | data | `21 · Maio · 2026` |
| `<div class="page">XX / 12</div>` | numeração (mantém) | `04 / 17` |

---

## Slide 01 · Capa · `Slide1_Capa.html`

| Campo | HTML | Exemplo atual |
|---|---|---|
| `client_name` | `<h1 class="title">…</h1>` | RAIO-X 360° (mantém) |
| `clinic_name` | `<div class="client">…</div>` | Clínica Cristiano Togni |
| `subtitle` | `<p class="desc">…</p>` | CCT Odonto · Diagnóstico inicial da presença digital |

---

## Slide 02 · Resumo Inicial · `Slide2_Resumo.html`

4 cards × 4 linhas cada. Cada linha é uma dupla **LABEL** + **VALOR**:

**Card 1 · Sobre o Negócio**
- FOCO · *Facetas de resina e Implantes*
- TICKET MÉDIO · *R$5k (resina) · R$15k (implante)*
- ATUAÇÃO · *+22 anos em Reabilitação Oral*
- CANAIS · *Instagram + Google Ads (anterior)*

**Card 2 · Atendimento Comercial** (`<div class="alert">` = triângulo coral)
- QUEM ATENDE · *Secretária — comissão R$15/agend.*
- COMPARECIMENTO · *4 a cada 10 (40%)* ⚠
- FOLLOW-UP · *Não faz* ⚠
- SOCIAL SELLING · *Não sabe o que é* ⚠

**Card 3 · Público e Posicionamento**
- LOCALIZAÇÃO · *Curitiba — Novo Mundo*
- PACIENTE IDEAL · *Pessoas em busca de reabilitação oral*
- POSICIONAMENTO · *Intermediário / Premium*
- DIFERENCIAIS · *+22 anos de experiência*

**Card 4 · Metas e Histórico**
- FATURAMENTO ATUAL · *R$20k–50k / mês*
- META 6M · *R$100k / mês*
- AGÊNCIA ANTERIOR · *Insatisfeito com resultados* ⚠
- REMARKETING · *Sem lista de pacientes*

→ Para marcar item como alerta, troque `<div class="alert empty"></div>`
por `<div class="alert"><svg>...triângulo coral...</svg></div>`.

---

## Slide 03 · Diagnóstico Geral · `Slide3_Diagnostico.html`

5 canais com 4 campos cada: ícone (Instagram, Facebook, Google MN,
câmera/materiais, globo/site), **status** (BOM / ATENÇÃO / CRÍTICO /
PENDENTE), **descrição**, **% de saúde** (0-100 ou —).

Classe da linha: `s-bom` ciano, `s-atencao` laranja, `s-critico` coral,
`s-pendente` cinza tracejado.

---

## Slides 04-07 · Análises por Canal

Estrutura comum (Slide4_IG_Estrutura, Slide5_IG_Feed,
Slide6_Facebook, Slide7_GoogleMN):
- `h1` · "Análise X · Y"
- `.sub` · subtítulo
- IG mock à esquerda: `@handle` + slot pra screenshot + 3 stats
- Lista **Pontos Positivos** (✓ ciano) com N itens
- Lista **Pontos de Atenção** (⚠ coral) com N itens

→ Cards têm `height: 78px` fixo para acomodar listas maiores sem
quebrar. Não mudar.

---

## Slide 08 · Materiais · `Slide8_Materiais.html`

Igual aos slides 04-07, mas o mock à esquerda é **slot único** para
amostra de materiais (não tem stats embaixo).

---

## Slide 09 · Benchmark · `Slide9_Benchmark.html`

Tabela com **1 coluna critério + 4 colunas concorrentes** (cliente +
3 referências). Linhas: Seguidores, Posts, Frequência, Qualidade Feed,
Antes/Depois, Depoimentos, Google MN, Identidade Visual.

- Concorrentes ganham badge `<span class="trend up/upx2/eq">+X%</span>`
  para indicar o quanto estão à frente do cliente.
- Coluna lateral direita tem **Resumo** + **Takeaway**.

---

## Slides Persona · `SlidePersona_Facetas.html` · `SlidePersona_Implantes.html`

Hub radial com 6 cards orbitando uma persona central.
- Centro: ícone genérico + nome + idade + cidade + ticket pill
- 6 cards: Quem é · Precisa · Vê & Ouve · Dores & medos · Faz · Diz
- Cada card tem 3 bullets

→ Para um novo procedimento, **copiar** um dos dois arquivos e trocar
o ticket pill (ex: "Persona A · Lentes") + os bullets.

---

## Slide Referências · `SlideReferencias.html`

2 perfis com mock IG + 3 bullets "Pontos de referência" + 1 linha
"→ Pra trazer" no rodapé.

---

## Slide Sonho · `SlideSonho.html`

- Imagem à esquerda (slot drag-and-drop com aspas decorativas)
- Frase grande com palavra em **gradiente**
- Card "O que ele busca" descritivo
- 3 pills: Faturamento · Pacientes · Posicionamento

---

## Slide Estratégia · `SlideEstrategia.html`

Donut central (R$ X/mês + R$ Y/dia) à esquerda, 3 cards empilhados à
direita (Oferta 60% · Relacionamento 20% · Descoberta 20%).

→ Para mudar a distribuição, ajustar **dois lugares**:
1. Os `stroke-dasharray` no SVG do donut (circunferência total 1307)
2. Os textos `R$ X/dia` e `R$ Y/mês` + `% pct` nos 3 cards à direita

---

## Slide 10 · Recomendações · `Slide10_Recomendacoes.html`

Timeline 3 fases (URGENTE / IMPORTANTE / CRESCIMENTO), cada uma com
lista numerada. Trocar bullets de cada coluna conforme o briefing.

---

## Slide 11 · Plano · `Slide11_Plano.html`

Gantt 4 semanas. Cada `.row.body` tem `.task-cell` (tarefa + badge
B/C/A) e 4 `.wk` com `.bar` posicionado na semana certa (`span2` para
spans).

---

## Slide 12 · Próximos Passos · `Slide12_ProximosPassos.html`

2 colunas:
- **B2donto vai cuidar** (ciano) · 5 entregas
- **Cliente precisa fazer** (laranja) · 5 ações (primeira com tag
  URGENTE)

+ barra **Expectativa** embaixo com prazos.

---

## Slide Atendimento · Funil de conversão · `SlideAtendimento.html` *(novo v9)*

Diagnostica onde os contatos de anúncio vazam, da resposta ao
comparecimento. Layout em duas faixas:

- **Funil** (3 `.step`): `1` Tempo de resposta · `2` Agenda avaliação ·
  `3` Comparece. Setas brancas `›` entre os cards.
- **Apoio** (3 `.mini`): `4` Quem atende · `5` Canal de agendamento ·
  `6` Perda no atendimento.

Anatomia de cada card (igual no Comercial):

| Parte | Classe | O que é |
|---|---|---|
| Badge nº | `.num` | número fixo do card |
| Status | `.sig` | aparece coral (`warn`) ou check ciano (`ok`) conforme a classe do card |
| Rótulo | `.lbl` | nome da etapa (UPPERCASE) |
| Valor | `.val` | o dado do cliente (ex.: "Mais de 4 minutos") |
| Observação | `.obs` | por que isso importa |
| Melhoria | `.melhoria` | recomendação (linha ciano, prefixo ↗) |

**Status:** card crítico usa `class="step warn"` / `class="mini warn"`
(borda coral + fundo levemente vermelho); card saudável usa `ok` (borda
ciano + check). Trocar a palavra `warn`↔`ok` na `<div>` do card.

**Edição por cliente:** cada card tem `data-field` único
(`atend_tempo`, `atend_agendou`, `atend_compareceu`, `atend_quem`,
`atend_agenda`, `atend_perda`) — use como âncora pro find/replace manual,
ou passe os trechos no `_substituir_html` do JSON. O subtítulo é wired via
`atend_sub`.

---

## Slide Comercial · Maturidade do processo · `SlideComercial.html` *(novo v9)*

Grid de **6 cards** (`.card`) de maturidade comercial, mesma anatomia do
Atendimento: `1` Social selling · `2` Etiquetagem & CRM · `3` Follow-up
(quem sumiu) · `4` Cadência (compareceu) · `5` Lembretes de consulta ·
`6` Indicação & base.

- Status `warn`/`ok` igual ao Atendimento (`class="card warn"` etc.).
- `data-field`: `com_social`, `com_etiqueta`, `com_followup`,
  `com_cadencia`, `com_lembretes`, `com_indicacao`.
- Subtítulo wired via `com_sub`.

---

## Slide CTA · Fechamento · `SlideCTA.html` *(novo v9)*

Slide de encerramento centralizado:
- `.eyebrow` (ciano, UPPERCASE) → `cta_eyebrow`
- `h1` com `.hl` ciano na palavra de destaque → `cta_destaque`
- `.lead` (parágrafo de apoio, aceita `<b>`) → `cta_lead`
- `.cta` botão verde-água com ícone de WhatsApp → texto via `cta_botao`
- `.sub-cta` (linha pequena abaixo do botão) → `cta_subtexto`
- `.badges` (3 reforços com `+` ciano) — editar direto no HTML

→ **Atenção de uso:** a copy padrão é de venda ("Quero acelerar minhas
vendas com a B2donto"). Como o RX360 é de cliente **já fechado**, suavizar
o tom (ex.: virar "Próximos passos com a B2donto") ou tirar o slide da
`SLIDE_ORDER` quando não fizer sentido.

---

## Como o Claude deve usar este guia

1. **Receber os dados do briefing** do gestor (cliente, persona, dados
   de canais, recomendações, plano, etc).
2. **Para cada slide listado acima**, copiar o HTML, abrir, e usar
   find/replace para substituir cada campo pelo valor do cliente atual.
   Manter intacto o restante do markup e CSS.
3. **Gerar o `deck_completo.html`** atualizado, apontando para os
   novos arquivos.
4. **Entregar o pacote** ao gestor com instruções: abrir
   `deck_completo.html` no Chrome → Cmd+P → Salvar como PDF →
   paisagem, sem margens, escala "Personalizada 100%".

→ Não inventar dados. Se algum campo faltar no briefing, deixar o
placeholder original e apontar a falta no fim.
