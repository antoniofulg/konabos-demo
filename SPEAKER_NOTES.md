# Speaker Notes — Harness-Driven AI Engineering (Live Demo · 30 min)

**Projeto ao vivo:** `Konabos Homepage — Futuristic Concept` (reimaginação futurista da `konabos.com` — consultoria AI-native de DXP / Kontent.ai & AI Engineering).  
**Canvas visual:** `presentation.excalidraw` (7 frames horizontais `1360×820`, fáceis de navegar em zoom frame a frame no Orca ou dar zoom-out para mostrar o fluxo completo).

---

## Pre-Flight Checklist (10 min antes de entrar ao vivo)

- [ ] **Wispr Flow:** conferir que **auto-mute está desligado** (ou microfone correto selecionado) para ditar prompts com fluidez sem cortar o áudio da call.
- [ ] **Ego Lite:** abrir com as referências futuristas já selecionadas (**Pinterest + Mobbin / Recent.design / Refero**) e garantir que os prints/links estejam em `references/` e documentados em `references/README.md`.
- [ ] **Excalidraw no Orca:** abrir `presentation.excalidraw`, dar zoom limpo no **Frame 01** (`01 — From One-Shot to Harness`) e testar a transição suave do Frame 01 até o Frame 07.
- [ ] **App & Gates:** confirmar dev server rodando localmente, portas livres para os worktrees paralelos do Orca e rodar `bun run check` uma vez antes de começar para ter certeza de que a base está 100% verde.
- [ ] **Limpeza de tela:** fechar notificações (Do Not Disturb ativo), aumentar zoom da fonte no terminal/editor para leitura confortável no screen share.

---

## Run of Show (30 minutos)

### `00:00 – 03:00` · Abertura: O Problema do One-Shot Prompting
- **Gancho:** Todo mundo já gerou uma landing page em 30 segundos com um prompt — e 90% delas têm a mesma cara de *AI slop*, quebram no mobile e acumulam dívida técnica invisível.
- **Tese:** Quando construímos projetos reais como a `konabos.com`, a diferença não está em "um prompt mágico", e sim no **Harness** ao redor do modelo (referências, regras, skills, gates determinísticos e verificação independente).
- **O que vamos fazer hoje:** Em menos de 30 minutos, vamos construir ao vivo um conceito futurista da **Konabos Homepage** usando o mesmo fluxo que usamos em produção — com agentes rodando em paralelo no Orca enquanto exploramos a arquitetura do nosso harness.

### `03:00 – 06:00` · Referências Primeiro + `BRIEF.md`
- Abrir `references/README.md` e mostrar rapidamente as capturas **desktop-first (`1440px`)** curadas via **Ego Lite** (**Pinterest + Mobbin / Recent.design / Refero**; citar `inspicado.com` como bookmark opcional para o time acompanhar no futuro).
  - **Mensagem-chave:** *Referências antes de prompts.* As referências desktop lideram a direção visual e o ritmo; o mobile (`375px`) é derivado de forma limpa preservando budgets de performance e acessibilidade. Não é copiar — é extrair ritmo tipográfico, hierarquia e já anotar **o que evitar** (ex.: shaders sem limite no mobile, scroll-jacking, glassmorphism sem contraste).
- Abrir `BRIEF.md` (*Konabos Homepage — Futuristic Concept*):
  - Mostrar as **5 seções**, as **3 Variation Directions** (A: *Orbital Precision*, B: *Neo-Swiss Luminance*, C: *Kinetic Glass & Data Grid*) e os **critérios observáveis** (WCAG AA, 375px + 1440px, SEO/JSON-LD, `prefers-reduced-motion`, `bun run check` verde).

### `06:00 – 08:00` · Disparar 2–3 Variações em Paralelo no Orca
- Criar 2 ou 3 worktrees paralelos no Orca (um para cada direção visual do `BRIEF.md`) usando o **Prompt 1** abaixo (ou ditando pelo Wispr Flow).
- **Frase de efeito:** *"Nunca aceite a primeira tentativa de um modelo. Paralelismo cria opções; gosto humano faz a curadoria."*
- Deixar os agentes trabalhando em background e mudar para o `presentation.excalidraw`!

### `08:00 – 18:00` · Walk-Through dos Frames 01 a 06 no `presentation.excalidraw` *(enquanto os agentes constroem)*

- **Frame 01 (`08:00 – 09:30`) — From One-Shot to Harness**
  - Comparar coluna vermelha (*One-Shot*) vs. coluna azul (*Harness-Driven Delivery* da `konabos.com`).
  - Fechar com o banner escuro: **"Trust the harness, not luck."**

- **Frame 02 (`09:30 – 11:30`) — Guidelines & The Continuous Harness Loop**
  - Destacar a dor real de frontend: *"Você corrige um bug de UI na Sessão 1, abre a Sessão 2 com um agente novo e ele repete exatamente o mesmo erro."*
  - Percorrer o ciclo: **Recurring Mistake → Project Guideline (`docs/guidelines/*`, `DESIGN.md`) → Indexado no `AGENTS.md` (*Select context by impact*) → Verificado automaticamente pelo `wtk` em toda sessão futura.**
  - Mostrar o painel lateral com o **Pinned Skill Stack**: `wtk`, `frontend-craft`, `impeccable`, `TanStack Start + Tailwind v4`.

- **Frame 03 (`11:30 – 13:30`) — Frontier Models & Workflow Toolkit (`wtk`)**
  - Contraste: modelos fracos pediam micro-specs passo a passo (queimavam tokens e quebravam no primeiro imprevisto). Com modelos frontier, congelamos apenas um **contrato observável curto** (`wtk-discover` → `wtk-lean / wtk-plan`), travando só decisões **difíceis de reverter (`Decided`)** e budgets, deixando código reversível livre para o builder.
  - Dar destaque especial ao **`wtk-plan-review` (Adversarial Plan Review):** antes de escrever 1 linha de código, um subagente não-autor tenta **quebrar o plano** — encontrando furos arquiteturais, modos de falha e pontos cegos enquanto corrigir ainda é *"uma edição de parágrafo"*.

- **Frame 04 (`13:30 – 15:30`) — Deterministic Gates, `frontend-craft` & Real Engineering**
  - **Camada Determinística (0 LLM Tokens):** `oxlint --deny-warnings` → `bun fmt --check` → `TypeScript 7` → `bun test` → `pre-push` hook bloqueando push direto na `main`. *"Não gaste inteligência de modelo frontier revisando ponto-e-vírgula."*
  - **`frontend-craft` skill:** codifica domínio de frontend (hierarquia, 375px/1440px, WCAG AA, HTML semântico, SEO/JSON-LD, inspeção visual real no browser) pareado com `wtk` para nunca cair no padrão genérico de LLM.
  - **Caso Real — Footer da `konabos.com` (`gpu-effects.ts`):** mostrar que o efeito bonito (`footer-waves` + `glass-lens`) não foi copy-paste cego — por trás existe engenharia real: seletor pré-paint 3-tier (`full | light | static`), teto mobile `0.8 MP / 30 fps`, fallback WebP estático 80-thread, crash-guard iOS Jetsam de 5s, toggle de `Lite mode` e respeito a `prefers-reduced-motion`.

- **Frame 05 (`15:30 – 17:00`) — Verifier vs. Deep Review (`wtk-deep-review`)**
  - Mostrar o pipeline superior: `Implementer → Verifier → Deep Review → Verdict`.
  - Deixar cristalina a diferença lado a lado:
    - **Verifier:** prova o contrato (*"Construímos o que `BRIEF.md` / `plan.md` pediu?"* — critérios observáveis, estados de UI, `bun run check`).
    - **Deep Review (`wtk-deep-review`):** roda *depois* que o Verifier passa; revisores não-autores inspecionam **cada linha de cada hunk + cada guideline vinculada**, exigem prova causal (`Premise → Path → Verdict`), pulam ruído que já é papel do linter e emitem veredito determinístico: **`SHIP` / `FIX_BEFORE_SHIP` / `REWORK`**.

- **Frame 06 (`17:00 – 18:00`) — Orca Live Flow**
  - Dar zoom-out rápido para mostrar a jornada inteira e voltar no Frame 06 como ponte direta para ver o que os agentes do Orca acabaram de construir!

### `18:00 – 22:00` · Curadoria Humana das Variações ao Vivo
- Abrir lado a lado os previews das variações construídas no Orca (Direction A, B e C).
- Avaliar em voz alta como um Tech Lead / Design Engineer:
  - Qual **Hero** comunica melhor a Konabos futurista?
  - Qual **ritmo tipográfico e contraste** funciona melhor?
  - Qual seção de **Proof / Telemetry** tem mais credibilidade técnica?
- Fazer *cherry-pick* explícito (ex.: *"Vamos ficar com a direção espacial da A no Hero e na banda de Proof, mas trazer a clareza editorial dos 3 pilares da B"*).

### `22:00 – 26:00` · Consolidação + `frontend-craft` + Verifier & `wtk-deep-review`
- Disparar o **Prompt 2** para consolidar o *cherry-pick* na branch principal de demo e aplicar a revisão de **`frontend-craft`** (SEO, JSON-LD, WCAG AA, 375px/1440px, `prefers-reduced-motion`).
- Disparar o **Prompt 3 (Verifier)** em um subagente independente (sem viés de autor) para provar o contrato do `BRIEF.md` e rodar `bun run check`.
- Disparar o **Prompt 4 (`wtk-deep-review`)** para auditar cada hunk alterado e cada guideline do projeto com prova causal e veredito (`SHIP / FIX_BEFORE_SHIP / REWORK`).
- Mostrar o terminal com `bun run check` 100% verde e o preview final rodando limpo em desktop e mobile!

### `26:00 – 30:00` · Frame 07 (Start Monday) + Q&A
- Voltar ao **Frame 07** (`07 — AI Engineering Best Practices (Start Monday)`) e fechar com os 6 hábitos práticos que qualquer time pode adotar na segunda-feira sem precisar construir plataforma customizada.
- Abrir para perguntas!

---

## Prompt Snippets (Prontos para Colar ou Ditar via Wispr Flow)

### 1. Disparar Variações Paralelas no Orca (Direction A, B ou C)
> Adapte apenas a linha da direção (`Direction A`, `Direction B` ou `Direction C`) em cada worktree.

```text
Read BRIEF.md, AGENTS.md, and references/README.md (plus any screenshots in references/).
Build the "Konabos Homepage — Futuristic Concept" landing page following Direction A: Orbital Precision (Dark Spatial Editorial).
Follow our frontend-craft standards: semantic HTML landmarks, WCAG AA contrast, visible focus states, SEO meta + JSON-LD, prefers-reduced-motion safety, and responsive 375px/1440px layout.
Run `bun run check` when done and summarize any visual or engineering tradeoffs.
```

*(Para o Worktree 2, troque por `Direction B: Neo-Swiss Luminance (High-Contrast Light Futuristic)`. Para o Worktree 3, troque por `Direction C: Kinetic Glass & Data Grid (Hybrid Daylight-to-Deep-Space)`.)*

### 2. Consolidação (Cherry-Pick) + Revisão `frontend-craft`
```text
Consolidate our curated picks for the "Konabos Homepage — Futuristic Concept" into this branch:
- Keep the Hero composition and typography scale from Variation [A/B/C]
- Bring the 3-Pillar Architecture clarity from Variation [A/B/C]
- Keep the Engineering Proof & Telemetry band and footer craft from Variation [A/B/C]

Then run a full `frontend-craft` pass: verify semantic HTML, WCAG AA contrast, keyboard focus order, 375px mobile & 1440px desktop spacing (zero horizontal overflow), SEO head + valid JSON-LD, and `prefers-reduced-motion`. Fix any issues and run `bun run check`.
```

### 3. Verifier Independente (Prova do Contrato — Zero Viés de Autor)
```text
Act as an independent Verifier (you did not author this code).
Verify the current implementation strictly against BRIEF.md acceptance criteria:
1. All 5 sections present and coherent for "Konabos Homepage — Futuristic Concept"
2. Semantic landmarks, single h1, WCAG AA contrast, keyboard focus rings, skip link
3. Responsive check at 375px mobile and 1440px desktop (zero horizontal overflow)
4. SEO meta tags + valid Organization/WebSite JSON-LD
5. prefers-reduced-motion handling and zero console/runtime errors
6. Run `bun run check` and report exact pass/fail evidence per criterion.
Do not edit code; report findings clearly so the implementer can fix any gap.
```

### 4. Deep Review (`wtk-deep-review` — Hunks + Guidelines + Prova Causal)
```text
Run a `wtk-deep-review` pass as a fresh non-author reviewer now that the Verifier is green.
Inspect every changed hunk line in the diff and cross-check against every bound guideline in AGENTS.md and project docs.
- Skip anything already enforced by oxlint / formatter / TypeScript.
- For any finding, provide causal proof: Premise -> Path -> Verdict.
- End with a deterministic verdict: SHIP, FIX_BEFORE_SHIP, or REWORK.
```

---

## Plano B (Se o Wi-Fi ou a API ficar lenta ao vivo)
- Se um dos 3 worktrees atrasar, compare imediatamente os 2 que terminarem primeiro — a lição de *variações + curadoria humana* funciona perfeitamente com 2 direções.
- Se precisar acelerar o final, rode o `Verifier` focado em `bun run check` + inspeção rápida no browser (375px e 1440px) e mostre o relatório de `wtk-deep-review` no terminal destacando o formato `Premise -> Path -> Verdict` + `SHIP`.
