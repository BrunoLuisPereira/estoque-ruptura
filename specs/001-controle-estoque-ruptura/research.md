# Research: Sistema de Controle de Estoque com Simulação de Ruptura

## Decision: Vanilla web app with LocalStorage persistence

**Rationale**: O requisito exige HTML, CSS e JavaScript puros, interface simples e armazenamento local. Usar apenas tecnologias nativas do navegador mantém o projeto acessível para fins acadêmicos e facilita a manutenção.

**Alternatives considered**:
- Frameworks JavaScript (React, Vue, Angular)
  - Rejeitado: adicionam complexidade e não aumentam valor para um protótipo acadêmico local.
- Backend ou banco de dados externo
  - Rejeitado: conflitariam diretamente com a restrição de sistema local e LocalStorage.

## Decision: Simulação de ruptura com variação percentual de demanda

**Rationale**: Modelar cenários como estável e volátil usando percentuais de variação sobre a demanda média diária fornece transparência e permite comparar rapidamente riscos.

**Formula proposta**:
- `demandaSimulada = demandaMedia * (1 + volatilidade)`
- `diasAteRuptura = max((estoqueAtual - estoqueSeguranca) / demandaSimulada, 0)`
- `reposicaoSugerida = max(demandaMedia * leadTime + estoqueSeguranca - estoqueAtual, 0)`

**Alternatives considered**:
- Simulação estocástica com distribuição normal
  - Rejeitado: mais difícil de explicar e menos alinhado com clareza acadêmica.
- Modelos baseados apenas em lead time sem volatilidade
  - Rejeitado: não atenderia aos cenários de demanda volátil exigidos.

## Decision: Níveis de risco baseados em dias até a ruptura

**Rationale**: Classificar o risco por prazo até ruptura é intuitivo e permite indicar produtos críticos de forma rápida.

**Níveis de risco sugeridos**:
- Baixo: > 14 dias
- Médio: 7-14 dias
- Alto: < 7 dias

**Alternatives considered**:
- Pontuação complexa de risco com múltiplos fatores
  - Rejeitado: esmaga a simplicidade e torna o sistema menos intuitivo.

## Decision: UI concentrada em formulário + tabela + resultado direto

**Rationale**: Um formulário único para cadastro e uma tabela de produtos com resultados consolidados mantêm a interface direta.

**Alternatives considered**:
- Dashboard multi-aba
  - Rejeitado: adiciona complexidade na navegação, contrariando o princípio de simplicidade.
- Visualizações gráficas complexas
  - Rejeitado: útil, mas opcional para uma entrega inicial acadêmica.
