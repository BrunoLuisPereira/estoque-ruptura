# Quickstart: Sistema de Controle de Estoque com Simulação de Ruptura

## Pré-requisitos

- Navegador moderno (Chrome, Edge, Firefox, Safari)
- Acesso aos arquivos do projeto
- Nenhum backend ou servidor é necessário

## Arquivos principais

- `index.html`
- `style.css`
- `script.js`

## Como executar

1. Abra `index.html` em um navegador.
2. No formulário de cadastro, adicione um produto com:
   - Nome
   - Estoque atual
   - Demanda média diária
   - Lead time
   - Estoque de segurança
3. Clique em "Salvar produto" ou equivalente.
4. Clique em "Executar simulação".
5. Verifique a tabela de produtos e os resultados de simulação para cada cenário.
6. Recarregue a página para confirmar que os dados persistem no LocalStorage.

## Cenários de validação

### Cenário 1: Produto em condição estável

- Nome: Produto A
- Estoque atual: 100
- Demanda média diária: 10
- Lead time: 5
- Estoque de segurança: 20

**Esperado**:
- Dias até ruptura: 8
- Reposição sugerida: valor que cubra lead time + estoque de segurança menos o estoque atual
- Nível de risco: médio ou baixo para cenário estável
- Produto não necessariamente crítico em cenário estável

### Cenário 2: Produto volátil 45%

- Mesmo produto, executar simulação com volatilidade de 45%

**Esperado**:
- Dias até ruptura menores do que no cenário estável
- Nível de risco mais alto
- Produto marcado como crítico se o prazo de ruptura for curto

### Cenário 3: Persistência local

- Após cadastrar produtos e salvar, recarregue a página.
- Confirme que os produtos ainda aparecem na tabela.
- Execute a simulação novamente e verifique os resultados.

## Resultado de validação

A validação está correta quando:
- o produto foi cadastrado e aparece na tabela;
- os resultados de simulação mudam entre estável e volátil;
- um produto de alto risco é destacado como crítico;
- os produtos persistem após recarga de página.
