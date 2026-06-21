# UI Contract: Sistema de Controle de Estoque com Simulação de Ruptura

## Formulário de cadastro de produto

- `nome` (string): nome do produto
- `estoqueAtual` (number): quantidade disponível atualmente
- `demandaMediaDiaria` (number): demanda média diária esperada
- `leadTime` (number): tempo de reposição em dias
- `estoqueSeguranca` (number): estoque reserva mínimo
- A submissão deve validar campos obrigatórios e exibir erros simples ao usuário.
- O botão principal deve ser "Salvar produto" ou similar.

## Tabela de produtos cadastrados

Colunas esperadas:
- Nome do produto
- Estoque atual
- Demanda média diária
- Lead time
- Estoque de segurança
- Ações (editar/remover)
- Status ou indicação de risco geral

Comportamento:
- Cada produto salvo deve ser exibido em uma linha.
- A tabela deve ser atualizada imediatamente após adicionar, editar ou remover um produto.
- O estado da tabela deve ser restaurado a partir do LocalStorage ao recarregar a página.

## Simulação de resultados

A simulação deve fornecer para cada cenário:
- `diasAteRuptura` (number)
- `reposicaoSugerida` (number)
- `nivelRisco` (string): "Baixo", "Médio" ou "Alto"
- `critico` (boolean) ou indicador visual de produto crítico

Cenários suportados:
- Estável
- Volátil 10%
- Volátil 25%
- Volátil 45%

## Interações

- O usuário deve poder acionar a simulação com um único botão.
- O resultado deve ser recalculado sempre que houver alteração nos dados do produto ou no cenário ativo.
- A interface deve manter foco na clareza e evitar controles confusos.

## LocalStorage

- Produtos devem ser armazenados em uma chave explícita, por exemplo `estoque-produtos`.
- A leitura e gravação devem ser transparantes e ocorrer em operações de salvar/excluir produto.
- Dados inválidos no LocalStorage devem ser tratados com fallback para um estado vazio.
