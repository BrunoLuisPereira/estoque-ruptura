const STORAGE_KEY = 'estoque-produtos';
const scenarioDefinitions = [
  { id: 'stable', name: 'Estável', volatility: 0.0 },
  { id: 'volatile10', name: 'Volátil 10%', volatility: 0.1 },
  { id: 'volatile25', name: 'Volátil 25%', volatility: 0.25 },
  { id: 'volatile45', name: 'Volátil 45%', volatility: 0.45 }
];

const productForm = document.getElementById('product-form');
const productTableBody = document.getElementById('product-table-body');
const productTableEmpty = document.getElementById('product-table-empty');
const resultsTableBody = document.getElementById('results-table-body');
const resultsTableEmpty = document.getElementById('results-table-empty');
const scenarioOptions = document.getElementById('scenario-options');
const summaryText = document.getElementById('summary-text');
const formMessage = document.getElementById('form-message');
const simulateButton = document.getElementById('simulate-button');
const cancelEditButton = document.getElementById('cancel-edit-button');
const saveButton = document.getElementById('save-button');

let products = [];
let selectedScenarios = new Set(scenarioDefinitions.map((scenario) => scenario.id));
let editingProductId = null;

function init() {
  renderScenarioControls();
  loadProducts();
  renderProductTable();
  renderSummary();
  renderSimulationResults();
  productForm.addEventListener('submit', handleFormSubmit);
  simulateButton.addEventListener('click', handleSimulate);
  cancelEditButton.addEventListener('click', cancelEdit);
}

function renderScenarioControls() {
  scenarioOptions.innerHTML = '';

  scenarioDefinitions.forEach((scenario) => {
    const wrapper = document.createElement('label');
    wrapper.className = 'scenario-option';
    wrapper.innerHTML = `
      <input type="checkbox" value="${scenario.id}" checked />
      <span>${scenario.name}</span>
    `;

    const checkbox = wrapper.querySelector('input');
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) {
        selectedScenarios.add(scenario.id);
      } else {
        selectedScenarios.delete(scenario.id);
      }
      renderSimulationResults();
      renderSummary();
    });

    scenarioOptions.appendChild(wrapper);
  });
}

function loadProducts() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    products = [];
    return;
  }

  try {
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      products = parsed.map((item) => ({
        ...item,
        estoqueAtual: Number(item.estoqueAtual),
        demandaMediaDiaria: Number(item.demandaMediaDiaria),
        leadTime: Number(item.leadTime),
        estoqueSeguranca: Number(item.estoqueSeguranca)
      }));
    } else {
      products = [];
    }
  } catch (error) {
    console.warn('LocalStorage corrupted. Resetting product list.', error);
    products = [];
    localStorage.removeItem(STORAGE_KEY);
  }
}

function saveProducts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function handleFormSubmit(event) {
  event.preventDefault();
  const product = getProductFromForm();
  const validation = validateProduct(product);

  if (!validation.valid) {
    showFormMessage(validation.message, false);
    return;
  }

  if (editingProductId) {
    updateProduct(editingProductId, product);
    showFormMessage('Produto atualizado com sucesso.', true);
  } else {
    addNewProduct(product);
    showFormMessage('Produto cadastrado com sucesso.', true);
  }

  resetForm();
  renderProductTable();
  renderSimulationResults();
  renderSummary();
}

function getProductFromForm() {
  return {
    nome: document.getElementById('product-name').value.trim(),
    estoqueAtual: Number(document.getElementById('stock-current').value),
    demandaMediaDiaria: Number(document.getElementById('average-demand').value),
    leadTime: Number(document.getElementById('lead-time').value),
    estoqueSeguranca: Number(document.getElementById('safety-stock').value)
  };
}

function validateProduct(product) {
  if (!product.nome) {
    return { valid: false, message: 'O nome do produto é obrigatório.' };
  }

  if (!Number.isFinite(product.estoqueAtual) || product.estoqueAtual < 0) {
    return { valid: false, message: 'O estoque atual deve ser um número maior ou igual a 0.' };
  }

  if (!Number.isFinite(product.demandaMediaDiaria) || product.demandaMediaDiaria <= 0) {
    return { valid: false, message: 'A demanda média diária deve ser um número maior que 0.' };
  }

  if (!Number.isFinite(product.leadTime) || product.leadTime < 0) {
    return { valid: false, message: 'O lead time deve ser um número maior ou igual a 0.' };
  }

  if (!Number.isFinite(product.estoqueSeguranca) || product.estoqueSeguranca < 0) {
    return { valid: false, message: 'O estoque de segurança deve ser um número maior ou igual a 0.' };
  }

  return { valid: true };
}

function addNewProduct(product) {
  const newProduct = {
    id: `produto-${Date.now()}`,
    criadoEm: new Date().toISOString(),
    ...product
  };

  products.push(newProduct);
  saveProducts();
}

function updateProduct(id, changes) {
  products = products.map((product) => {
    if (product.id === id) {
      return { ...product, ...changes };
    }
    return product;
  });
  saveProducts();
  editingProductId = null;
  saveButton.textContent = 'Salvar produto';
}

function deleteProduct(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;

  const confirmed = confirm(`Deseja remover o produto "${product.nome}"?`);
  if (!confirmed) return;

  products = products.filter((item) => item.id !== id);
  saveProducts();
  renderProductTable();
  renderSimulationResults();
  renderSummary();
  showFormMessage('Produto removido.', true);
}

function editProduct(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;

  editingProductId = id;
  document.getElementById('product-id').value = id;
  document.getElementById('product-name').value = product.nome;
  document.getElementById('stock-current').value = product.estoqueAtual;
  document.getElementById('average-demand').value = product.demandaMediaDiaria;
  document.getElementById('lead-time').value = product.leadTime;
  document.getElementById('safety-stock').value = product.estoqueSeguranca;
  saveButton.textContent = 'Atualizar produto';
  showFormMessage('Editando produto. Salve para aplicar as alterações.', true);
}

function cancelEdit() {
  resetForm();
  showFormMessage('Edição cancelada.', true);
}

function resetForm() {
  editingProductId = null;
  document.getElementById('product-id').value = '';
  productForm.reset();
  saveButton.textContent = 'Salvar produto';
}

function showFormMessage(message, isSuccess) {
  formMessage.textContent = message;
  formMessage.style.color = isSuccess ? '#1d4f91' : '#9d1c22';
}

function renderProductTable() {
  productTableBody.innerHTML = '';

  if (products.length === 0) {
    productTableEmpty.style.display = 'block';
    return;
  }

  productTableEmpty.style.display = 'none';

  products.forEach((product) => {
    const stableResult = computeScenarioResult(product, scenarioDefinitions[0]);
    const isCritical = scenarioDefinitions.some((scenario) => computeScenarioResult(product, scenario).critico);
    const row = document.createElement('tr');
    row.className = isCritical ? 'product-critical' : '';

    row.innerHTML = `
      <td>${product.nome}</td>
      <td>${product.estoqueAtual.toLocaleString()}</td>
      <td>${product.demandaMediaDiaria.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>
      <td>${product.leadTime}</td>
      <td>${product.estoqueSeguranca}</td>
      <td><span class="risk-badge ${getRiskClass(stableResult.nivelRisco)}">${stableResult.nivelRisco}</span></td>
      <td>
        <button class="action-button edit" type="button" onclick="editProduct('${product.id}')">Editar</button>
        <button class="action-button delete" type="button" onclick="deleteProduct('${product.id}')">Excluir</button>
      </td>
    `;

    productTableBody.appendChild(row);
  });
}

function handleSimulate() {
  if (products.length === 0) {
    showFormMessage('Adicione ao menos um produto antes de executar a simulação.', false);
    return;
  }

  if (selectedScenarios.size === 0) {
    showFormMessage('Selecione pelo menos um cenário para simular.', false);
    return;
  }

  renderSimulationResults();
  renderSummary();
  showFormMessage('Simulação executada.', true);
}

function renderSimulationResults() {
  resultsTableBody.innerHTML = '';

  if (products.length === 0 || selectedScenarios.size === 0) {
    resultsTableEmpty.style.display = 'block';
    return;
  }

  resultsTableEmpty.style.display = 'none';

  products.forEach((product) => {
    scenarioDefinitions.forEach((scenario) => {
      if (!selectedScenarios.has(scenario.id)) {
        return;
      }

      const result = computeScenarioResult(product, scenario);
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${product.nome}</td>
        <td>${scenario.name}</td>
        <td>${result.diasAteRuptura.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}</td>
        <td>${result.reposicaoSugerida.toLocaleString()}</td>
        <td><span class="risk-badge ${getRiskClass(result.nivelRisco)}">${result.nivelRisco}</span></td>
        <td>${result.critico ? 'Sim' : 'Não'}</td>
      `;

      resultsTableBody.appendChild(row);
    });
  });
}

function computeScenarioResult(product, scenario) {
  const demandaSimulada = product.demandaMediaDiaria * (1 + scenario.volatility);
  const estoqueDisponivel = Math.max(product.estoqueAtual - product.estoqueSeguranca, 0);
  const diasAteRuptura = demandaSimulada > 0 ? Math.max(estoqueDisponivel / demandaSimulada, 0) : 0;
  const reposicaoSugerida = Math.max(
    Math.ceil(product.demandaMediaDiaria * product.leadTime + product.estoqueSeguranca - product.estoqueAtual),
    0
  );
  const nivelRisco = classifyRisk(diasAteRuptura);
  const critico = nivelRisco === 'Alto' || nivelRisco === 'Crítico';

  return {
    diasAteRuptura,
    reposicaoSugerida,
    nivelRisco,
    critico
  };
}

function classifyRisk(diasAteRuptura) {
  if (diasAteRuptura <= 0) {
    return 'Crítico';
  }
  if (diasAteRuptura < 7) {
    return 'Alto';
  }
  if (diasAteRuptura <= 14) {
    return 'Médio';
  }
  return 'Baixo';
}

function getRiskClass(nivelRisco) {
  if (nivelRisco === 'Baixo') {
    return 'risk-baixo';
  }
  if (nivelRisco === 'Médio') {
    return 'risk-medio';
  }
  if (nivelRisco === 'Alto') {
    return 'risk-alto';
  }
  return 'risk-critico';
}

function renderSummary() {
  if (products.length === 0) {
    summaryText.textContent = 'Cadastre produtos para visualizar o risco de ruptura.';
    return;
  }

  const activeScenarios = scenarioDefinitions.filter((scenario) => selectedScenarios.has(scenario.id));
  if (activeScenarios.length === 0) {
    summaryText.textContent = 'Selecione ao menos um cenário para iniciar a simulação.';
    return;
  }

  const criticalProducts = products.filter((product) =>
    activeScenarios.some((scenario) => computeScenarioResult(product, scenario).critico)
  );

  const productCount = products.length;
  const criticalCount = criticalProducts.length;
  const scenarioNames = activeScenarios.map((scenario) => scenario.name).join(', ');

  summaryText.textContent = `Simulação ativa: ${scenarioNames}. ${productCount} produto(s) cadastrado(s), ${criticalCount} produto(s) crítico(s).`;
}

window.editProduct = editProduct;
window.deleteProduct = deleteProduct;

init();
