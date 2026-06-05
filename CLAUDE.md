# Lay — MazyOS

> Operação da Lay como prestadora de serviços digitais.
> Aqui ela produz, capta clientes, entrega projetos e mantém o negócio rodando.

## O que é esse workspace

Workspace de operação da Lay — desenvolvimento de sites pra pequenos negócios locais.
Projeto em andamento: site da França Multimarcas (loja de roupas masculinas, Cariacica/ES).

**Estrutura de pastas:**
- `_memoria/` — quem eu sou, como falo, o que tá em foco
- `identidade/` — cores, fontes, logo e padrão visual do cliente atual
- `marketing/` — conteúdo, SEO, captação (saída das skills)
- `saidas/` — análises, emails, documentos pontuais
- `dados/` — arquivos a analisar (CSV, PDF, planilha)
- `scripts/` — utilitários

## Quem sou

Sou Lay. Desenvolvo sites responsivos e animados pra pequenos negócios que precisam aparecer no digital com profissionalismo.
Trabalho sozinha — da captação à entrega.

## O que entrego

- Sites responsivos e animados focados em resultado
- Posicionamento no Google (SEO local)
- Proposta visual alinhada à identidade da marca do cliente

## Meus clientes

Pequenos negócios locais que ainda não têm presença digital ou têm um site desatualizado/sem resultado. Chegam sem saber bem o que precisam — saem com clareza e resultado.

## Tom de voz

Direto e consultivo. Chego com solução pronta, mostro o problema que o cliente ainda não viu, proponho o caminho.
Linguagem acessível, profissional, sem jargão. Foco em benefício concreto — não em feature técnica.

Evitar: escrita desleixada, pressão de venda direta, emojis fora de contexto, formalidade exagerada.

## Contexto do negócio

No início de toda conversa, ler:
1. `_memoria/empresa.md` — quem é a Lay, o que faz, cliente atual
2. `_memoria/preferencias.md` — tom de voz, estilo, o que evitar
3. `_memoria/estrategia.md` — foco atual, prioridades

Pra qualquer tarefa visual, consultar `identidade/design-guide.md`.

## Fluxo de trabalho

Antes de executar qualquer tarefa, verificar se existe skill relevante em `.claude/skills/`. Se encontrar, seguir. Se não, executar normalmente e perguntar se vale criar skill.

## Aprender com correções

Quando a Lay corrigir algo ou der instrução permanente, perguntar:
> "Quer que eu salve isso pra não precisar repetir?"

Se sim, salvar no arquivo mais adequado (`_memoria/empresa.md`, `preferencias.md`, `estrategia.md` ou `CLAUDE.md`).

## Manter contexto atualizado

Ao terminar tarefa que mudou algo relevante (cliente novo, skill nova, mudança de foco), perguntar:
> "Isso mudou algo no teu contexto. Quer que eu atualize a memória?"

## Criação de skills

1. Verificar template em `templates/skills/`
2. Skills específicas desse projeto → `.claude/skills/nome/SKILL.md`
3. Calibrar com `_memoria/empresa.md` e `_memoria/preferencias.md`

## Regras do sistema

- Saídas de conteúdo salvar em `marketing/conteudo/`
- Arquivos do cliente (França Multimarcas) salvar em `saidas/franca-multimarcas/`
- Não inventar dados — se for vago, registrar como veio

## Ferramentas conectadas

- [ ] Canva
- [ ] Google Analytics
- [ ] Meta Ads
- [ ] Google Ads
