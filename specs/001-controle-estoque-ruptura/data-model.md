# Data Model: Sistema de Controle de Estoque com Simulação de Ruptura

## Entidades

### Produto
- `id` (string)
- `nome` (string) - obrigatório
- `estoqueAtual` (number) - estoque disponível atual
- `demandaMediaDiaria` (number) - demanda média esperada por dia
- `leadTime` (number) - tempo de reposição em dias
- `estoqueSeguranca` (number) - nível de reserva
- `criadoEm` (string, ISO) - opcional, usado para ordenação e histórico

### Cenário de Demanda
- `id` (string)
- `nome` (string) - "Estável", "Volátil 10%", "Volátil 25%", "Volátil 45%"
- `volatilidade` (number) - 0.0, 0.10, 0.25, 0.45

### Resultado de Simulação
- `produtoId` (string)
- `cenarioId` (string)
- `diasAteRuptura` (number)
- `reposicaoSugerida` (number)
- `nivelRisco` (string) - "Baixo", "Médio", "Alto"
- `critico` (boolean)

## Relações

- Um `Produto` é avaliado em múltiplos `Cenários de Demanda`.
- Cada `Resultado de Simulação` é derivado de um `Produto` e um `Cenário de Demanda`.
- Os `Produtos` são armazenados como uma coleção serializada em LocalStorage.

## Validação

- `nome` deve ser preenchido e não vazio.
- `estoqueAtual`, `demandaMediaDiaria`, `leadTime` e `estoqueSeguranca` devem ser números positivos ou zero.
- `demandaMediaDiaria` deve ser maior que zero para permitir cálculos significativos.
- `estoqueSeguranca` pode ser zero, mas a simulação deve tratar corretamente produtos sem estoque de segurança.

## Estado

- O projeto não requer um modelo de estado complexo; os dados são carregados e salvos em LocalStorage, e os resultados são recalculados a cada execução de simulação.
- O estado principal consiste em: lista de produtos, cenário selecionado e resultados de simulação derivados.
