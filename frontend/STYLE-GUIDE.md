# Style Guide Financy

O Financy usa a fonte Inter, superfícies claras e verde escuro nas ações principais. A interface combina texto, cor e ícones para mostrar estados dos controles, categorias e tipos de transação.

## Cores

Os tokens estão em [`src/styles/theme.css`](src/styles/theme.css). Por exemplo, `bg-brand-base` aplica a cor principal e `border-gray-300` aplica a cor da borda de um campo.

| Token | Hex | Uso |
| --- | --- | --- |
| `brand-dark` | `#124B2B` | Botão primário em hover |
| `brand-base` | `#1F6F43` | Ação principal, página selecionada, links e foco |
| `brand-disabled` | `#8FB7A1` | Fundo do botão primário desabilitado |
| `gray-800` | `#111827` | Texto principal e valores preenchidos |
| `gray-700` | `#374151` | Rótulos, ícones neutros e botões secundários |
| `gray-600` | `#4B5563` | Texto secundário |
| `gray-500` | `#6B7280` | Texto auxiliar |
| `gray-400` | `#9CA3AF` | Placeholder e conteúdo desabilitado |
| `gray-300` | `#D1D5DB` | Bordas padrão dos controles |
| `gray-200` | `#E5E7EB` | Hover neutro, bordas desabilitadas e tag cinza |
| `gray-100` | `#F8F9FA` | Fundo neutro |
| `black` | `#000000` | Preto neutro |
| `white` | `#FFFFFF` | Superfícies e texto sobre o verde da marca |
| `danger` | `#EF4444` | Ícone de ação destrutiva e sinalização de erro |
| `success` | `#19AD70` | Ícone de confirmação e feedback positivo |

### Cores de categorias

Use a variante `light` no fundo da tag e `dark` no texto. A variante `base` fica disponível para ícones e realces.

| Família | `dark` | `base` | `light` |
| --- | --- | --- | --- |
| `blue` | `#1D4ED8` | `#2563EB` | `#DBEAFE` |
| `purple` | `#7E22CE` | `#9333EA` | `#F3E8FF` |
| `pink` | `#BE185D` | `#DB2777` | `#FCE7F3` |
| `red` | `#B91C1C` | `#DC2626` | `#FEE2E2` |
| `orange` | `#C2410C` | `#EA580C` | `#FFEDD5` |
| `yellow` | `#A16207` | `#CA8A04` | `#F7F3CA` |
| `green` | `#15803D` | `#16A34A` | `#E0FAE9` |

A tag neutra combina fundo `gray-200` e texto `gray-700`.

## Tipografia

Use **Inter** em títulos, texto, rótulos e controles. O front-end carrega a versão variável localmente e usa a fonte do sistema como alternativa. A referência identifica a família. Os tamanhos e pesos abaixo são a escala adotada para reproduzir a hierarquia visual. [Inter no Google Fonts](https://fonts.google.com/specimen/Inter)

| Uso | Tamanho / entrelinha | Peso |
| --- | --- | --- |
| Título de página | 40 / 48 px | 500 |
| Título de seção | 24 / 32 px | 400 |
| Texto, valores, opções e botão médio | 16 / 24 px | 400 para texto e 500 para botão |
| Rótulo, botão pequeno, link, tag e tipo | 14 / 20 px | 500 |
| Ajuda e mensagem de validação | 12 / 16 px | 400 |

## Componentes

As dimensões abaixo são medidas de referência para implementação. Campos ocupam a largura disponível. Libere a largura dos botões com rótulo para acomodar textos de diferentes comprimentos.

### Campo de entrada e seleção

Campo de **48 px** de altura, raio de **8 px**, borda de **1 px**, recuo de **12 px** e ícone opcional de **16 px**. O rótulo fica acima e a ajuda ou o erro abaixo, com **8 px** entre o rótulo e o campo e **8 px** entre o campo e a mensagem.

| Estado | Aparência e comportamento |
| --- | --- |
| Vazio | Borda `gray-300`, rótulo `gray-700`, placeholder e ícone `gray-400`. |
| Em foco | Rótulo, ícone e cursor em `brand-base`. Mantenha um indicador visível para foco por teclado. |
| Preenchido | Texto e ícone em `gray-800`. |
| Erro | Destaque o ícone em `danger` e use `red-dark` no rótulo ou na mensagem de erro. Associe a mensagem ao campo com `aria-describedby` e sinalize o erro com `aria-invalid`. |
| Desabilitado | Borda `gray-200`, conteúdo `gray-400` e atributo `disabled`. |
| Seleção | Gatilho com o mesmo formato do campo e chevron à direita. Menu branco com borda `gray-300`, raio de **8 px** e sombra suave. Use um check `success` para indicar a opção selecionada. |

### Botão com rótulo

Use raio de **8 px** e ícone opcional de **16 px**, com **8 px** entre ícone e texto. As variantes abaixo já estão disponíveis no [componente Button](src/components/ui/button.tsx).

| Tamanho | Altura | Recuo horizontal |
| --- | --- | --- |
| Médio, `size="default"` | 48 px | 16 px |
| Pequeno, `size="sm"` | 36 px | 12 px |

| Variante | Padrão | Hover | Desabilitado |
| --- | --- | --- | --- |
| Primário, `variant="default"` | Fundo `brand-base` e texto branco | Fundo `brand-dark` | Fundo `brand-disabled` e texto branco |
| Secundário, `variant="outline"` | Fundo branco, borda `gray-300` e texto `gray-700` | Fundo `gray-200` | Borda `gray-200` e texto `gray-400` |

### Botão de ícone

Controle de **32 × 32 px** com raio de **8 px** e ícone de **16 px**. Use `variant="outline" size="icon"` para ações neutras e `variant="destructive" size="icon"` para exclusão. O hover usa fundo `gray-200`. O estado desabilitado suaviza a borda e o ícone. Inclua um nome acessível como `aria-label="Excluir categoria"`.

### Link

Use texto de **14 px** em `brand-base`. No hover, sublinhe o texto. Mantenha o indicador de foco visível ao navegar pelo teclado.

### Botão de paginação

Use **32 × 32 px** e raio de **8 px**. O padrão combina fundo branco e borda `gray-300`. O hover usa fundo `gray-200`. A página atual tem fundo `brand-base`, texto branco e `aria-current="page"`. Controles desabilitados usam borda `gray-200` e texto `gray-400`.

### Tag

Use formato de cápsula, altura de **28 px**, recuo lateral de **12 px** e texto de **14 px**. Aplique o par de cores da categoria e exiba seu nome.

### Tipo de transação

| Valor da API | Rótulo | Aparência |
| --- | --- | --- |
| `INCOME` | Entrada | Seta para cima em círculo e texto `green-dark` |
| `EXPENSE` | Saída | Seta para baixo em círculo e texto `red-dark` |

Use o ícone de **16 px** ao lado do rótulo para que a distinção continue clara sem depender da cor.
