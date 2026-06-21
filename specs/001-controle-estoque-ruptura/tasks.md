# Tasks: Sistema de Controle de Estoque com Simulação de Ruptura

**Input**: Design documents from `/specs/001-controle-estoque-ruptura/`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the static application shell and core assets.

- [X] T001 Create `index.html` with the product form, table placeholder, scenario controls, and simulation button
- [X] T002 Create `style.css` with base typography, layout grid, form styling, table styling, and critical product highlighting
- [X] T003 [P] Create `script.js` with module-level stubs for product data, LocalStorage, form handling, table rendering, and simulation logic
- [X] T004 [P] Add feature metadata and documentation references in `specs/001-controle-estoque-ruptura/plan.md`, `specs/001-controle-estoque-ruptura/research.md`, and `specs/001-controle-estoque-ruptura/data-model.md`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Implement the shared data model, LocalStorage persistence, and core UI behavior required by all stories.

- [X] T005 Implement the `Produto` model schema and LocalStorage persistence helpers in `script.js`
- [X] T006 Implement form validation and submission logic for adding and updating products in `script.js`
- [X] T007 Implement product table rendering and remove/edit row actions in `script.js`
- [X] T008 Implement LocalStorage restore on page load in `script.js`
- [X] T009 Implement scenario definitions and volatility factors for Estável, Volátil 10%, Volátil 25% e Volátil 45% in `script.js`

**Checkpoint**: After this phase, products can be created, persisted, displayed, and reloaded without simulation.

---

## Phase 3: User Story 1 - Gerenciar produtos e parâmetros de estoque (Priority: P1)

**Goal**: Allow the user to register and manage products with stock, demand, lead time, and safety stock.

**Independent Test**: Add or edit a product and confirm it persists and appears correctly in the table.

- [X] T010 [US1] Add and label input fields for `nome`, `estoqueAtual`, `demandaMediaDiaria`, `leadTime`, and `estoqueSeguranca` in `index.html`
- [X] T011 [US1] Implement product registration, update, and deletion workflows in `script.js`
- [X] T012 [US1] Persist product parameters in LocalStorage and restore them correctly after page reload in `script.js`
- [X] T013 [US1] Display product parameters clearly in the product table in `index.html` and `style.css`

**Checkpoint**: User Story 1 is complete when product management works independently from simulation results.

---

## Phase 4: User Story 2 - Simular cenários de ruptura (Priority: P1)

**Goal**: Allow the user to execute rupture simulations and see results for stable and volatile demand scenarios.

**Independent Test**: Execute a scenario and verify days until rupture, suggested replenishment, and risk level are calculated.

- [X] T014 [US2] Add scenario selection controls and a simulation button in `index.html`
- [X] T015 [US2] Implement the simulation algorithm for `diasAteRuptura`, `reposicaoSugerida`, and `nivelRisco` in `script.js`
- [X] T016 [US2] Display simulation results for Estável, Volátil 10%, Volátil 25% e Volátil 45% in `index.html`
- [X] T017 [US2] Recalculate simulation results immediately when product data changes in `script.js`

**Checkpoint**: User Story 2 is complete when simulation metrics are available for all required scenarios.

---

## Phase 5: User Story 3 - Identificar produtos críticos e recomendações de reposição (Priority: P2)

**Goal**: Highlight critical products and provide actionable replenishment guidance.

**Independent Test**: Run simulation and verify critical products are marked and replenishment suggestion is visible.

- [X] T018 [US3] Implement risk classification logic for Baixo, Médio e Alto in `script.js`
- [X] T019 [US3] Implement critical product indication and styling for high-risk items in `index.html` and `style.css`
- [X] T020 [US3] Display replenishment quantity recommendations alongside each product in `index.html`
- [X] T021 [US3] Add a summary indicator for critical products in `index.html`

**Checkpoint**: User Story 3 is complete when high-risk products are clearly marked and replenishment guidance is visible.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improve clarity, maintenance, and user guidance across the entire feature.

- [ ] T022 [P] Refine styling and responsive layout in `style.css` for clarity and ease of use
- [ ] T023 [P] Add inline developer comments and documentation for core logic in `script.js`
- [ ] T024 [P] Add user guidance text and instructions in `index.html`
- [ ] T025 [P] Validate LocalStorage fallback handling and empty-state behavior in `script.js`
- [ ] T026 [P] Update `specs/001-controle-estoque-ruptura/quickstart.md` with the final usage flow

---

## Dependencies & Execution Order

### Phase Dependencies
- Setup (Phase 1) must complete before Foundational (Phase 2).
- Foundational (Phase 2) must complete before any User Story phase.
- All User Story phases depend on Foundational completion.
- Polish (Phase 6) depends on completion of User Story phases.

### User Story Dependencies
- User Story 1 (US1) is the MVP foundation and should be implemented first.
- User Story 2 (US2) depends on US1 data entry and product persistence.
- User Story 3 (US3) depends on US2 simulation results but should remain visually independent.

### Parallel Opportunities
- `T002`, `T003`, and `T004` can run in parallel during Setup because they target different files or documentation.
- `T018`, `T019`, `T020`, and `T021` can be developed in parallel once the simulation engine is available.
- `T022`, `T023`, `T024`, and `T025` can run in parallel during polishing.

## Implementation Strategy

### MVP First
1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Validate that product management persists in LocalStorage
5. Stop and demonstrate before adding scenario simulation

### Incremental Delivery
1. Finish Setup and Foundational for a working product registry
2. Add simulation support for User Story 2
3. Add risk and critical product reporting for User Story 3
4. Polish UI and documentation last
