# Feature Specification: Sistema de Controle de Estoque com Simulação de Ruptura

**Feature Branch**: `001-controle-estoque-ruptura`

**Created**: 2026-06-21

**Status**: Draft

**Input**: User description: "Criar um Sistema de Controle de Estoque com Simulação de Ruptura. Objetivo: Permitir que o usuário acompanhe produtos em estoque e realize simulações para avaliar riscos de ruptura em diferentes cenários de demanda. Funcionalidades: - Cadastro de produtos. - Registro do estoque atual. - Definição da demanda média diária. - Definição do lead time. - Definição do estoque de segurança. - Simulação de cenários de demanda: - Estável - Volátil 10% - Volátil 25% - Volátil 45% Resultados esperados: - Dias estimados até a ruptura. - Quantidade sugerida para reposição. - Nível de risco do estoque. - Indicação de produtos críticos. - Tabela com os produtos cadastrados. Requisitos não funcionais: - Interface simples e intuitiva. - Utilizar HTML, CSS e JavaScript. - Armazenamento local com LocalStorage. - Código organizado e de fácil manutenção. - Projeto voltado para fins acadêmicos."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Gerenciar produtos e parâmetros de estoque (Priority: P1)

Um usuário acadêmico registra produtos e define o estoque atual, a demanda média diária, o lead time e o estoque de segurança para cada item.

**Why this priority**: Esta jornada entrega o valor central do sistema, permitindo que o usuário construa a base de dados necessária para simular rupturas.

**Independent Test**: Adicionar ou editar um produto com todos os parâmetros e verificar se ele aparece corretamente na tabela de produtos.

**Acceptance Scenarios**:

1. **Given** um usuário sem produtos cadastrados, **When** ele adiciona um novo produto com estoque, demanda média, lead time e estoque de segurança, **Then** o produto é exibido na tabela de produtos com os valores fornecidos.
2. **Given** um produto existente, **When** o usuário atualiza os dados de estoque ou parâmetros, **Then** a tabela e os cálculos de simulação refletem as mudanças.

---

### User Story 2 - Simular cenários de ruptura (Priority: P1)

O usuário escolhe ou visualiza automaticamente diferentes cenários de demanda e vê os resultados estimados de ruptura para cada produto.

**Why this priority**: Entender o risco de ruptura em cenários variados é o objetivo principal do sistema e define a utilidade da simulação.

**Independent Test**: Selecionar ou visualizar todos os cenários de demanda e verificar se o sistema calcula dias até a ruptura e risco sugerido.

**Acceptance Scenarios**:

1. **Given** ao menos um produto cadastrado, **When** o usuário solicita a análise de cenário estável, **Then** o sistema apresenta dias estimados até a ruptura, quantidade de reposição sugerida e nível de risco.
2. **Given** ao menos um produto cadastrado, **When** o usuário solicita a análise de cenário volátil de 10%, 25% ou 45%, **Then** o sistema apresenta resultados distintos para cada cenário e destaca o impacto da volatilidade.

---

### User Story 3 - Identificar produtos críticos e recomendações de reposição (Priority: P2)

O usuário visualiza quais produtos têm risco elevado e recebe uma indicação clara de quais itens exigem atenção imediata.

**Why this priority**: A indicação de produtos críticos torna a informação acionável e ajuda o usuário a priorizar decisões de reposição.

**Independent Test**: Verificar que produtos com risco elevado aparecem como críticos e que há uma sugestão de reposição para esses itens.

**Acceptance Scenarios**:

1. **Given** um produto com risco estimado maior em qualquer cenário, **When** a simulação é executada, **Then** o produto é marcado como crítico e recebe indicação de quantidade sugerida para reposição.

---

### Edge Cases

- O usuário tenta cadastrar um produto sem nome ou com valores de estoque inválidos.
- O usuário define demanda média zero ou lead time zero.
- O produto tem estoque menor ou igual ao estoque de segurança.
- Não há produtos cadastrados e o usuário tenta executar a simulação.
- Os dados de LocalStorage não estão presentes ao recarregar a página.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema deve permitir cadastrar produtos com nome, estoque atual, demanda média diária, lead time e estoque de segurança.
- **FR-002**: O sistema deve permitir editar e remover registros de produtos existentes.
- **FR-003**: O sistema deve mostrar todos os produtos cadastrados em uma tabela com os parâmetros principais de estoque.
- **FR-004**: O sistema deve permitir simular cenários de demanda estável e volátil com níveis de 10%, 25% e 45%.
- **FR-005**: O sistema deve apresentar para cada produto os dias estimados até a ruptura, a quantidade sugerida para reposição e o nível de risco do estoque.
- **FR-006**: O sistema deve indicar quais produtos são críticos com base no risco estimado de ruptura.
- **FR-007**: O sistema deve persistir os produtos e parâmetros no navegador usando LocalStorage e restaurar os dados após recarregar a página.
- **FR-008**: O sistema deve fornecer uma interface simples, com controles e labels claros para uso acadêmico.

### Key Entities *(include if feature involves data)*

- **Produto**: representa um item armazenado, incluindo nome, estoque atual, demanda média diária, lead time, estoque de segurança e status de risco.
- **Cenário de Demanda**: representa um perfil de uso para a simulação, como estável ou volátil em 10%, 25% e 45%.
- **Resultado de Simulação**: representa as métricas calculadas para cada produto em um cenário, incluindo dias até a ruptura, quantidade sugerida de reposição e nível de risco.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Um usuário pode cadastrar ao menos um produto e visualizá-lo na tabela de produtos sem suporte adicional.
- **SC-002**: O sistema exibe dias estimados até a ruptura para cada produto em todos os cenários suportados.
- **SC-003**: O sistema exibe uma recomendação clara de reposição e um nível de risco para cada produto.
- **SC-004**: Produtos e parâmetros cadastrados persistem após recarregar a página no mesmo navegador.
- **SC-005**: Pelo menos um produto com risco elevado é destacado como crítico em uma simulação de cenário volátil.
- **SC-006**: Um usuário acadêmico consegue completar o fluxo de cadastro e simulação em menos de 5 minutos com a interface disponível.

## Assumptions

- O sistema será usado em um único navegador e não requer autenticação ou armazenamento em servidor.
- A persistência é local e limitada ao mesmo navegador por meio de LocalStorage.
- O foco é um conjunto pequeno a moderado de produtos, compatível com uma interface de página única.
- A simulação de volatilidade aplica variação percentual à demanda média diária para estimar o tempo até ruptura.
- A interface será desenvolvida com HTML, CSS e JavaScript padrão, sem dependências de backend.
