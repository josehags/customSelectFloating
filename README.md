# customSelectFloating - Componente Customizado Salesforce (LWC)

Componente Lightning Web Component (LWC) reutilizavel que implementa um select (dropdown) com label flutuante (estilo Material Design) e seta customizada. Complemento ideal para o componente `customInputFloating`, mantendo a mesma linguagem visual em formularios.

## Preview

```
 ┌──────────────────────────┐
 │──Estado────────────────▾│
 │  Sao Paulo              │
 └──────────────────────────┘
```

## Funcionalidades

- Label flutuante sempre visivel acima do select
- Seta customizada (SVG) substituindo a nativa do navegador
- Validacao com estado de erro visual
- Suporte a campo obrigatorio (asterisco no label)
- Estado desabilitado com estilo visual
- Eventos de `change` e `blur` com detail

## Instalacao

Copie a pasta `customSelectFloating` para dentro do seu projeto Salesforce:

```
force-app/main/default/lwc/customSelectFloating/
```

## Uso

### Exemplo basico

```html
<c-custom-select-floating
  label="Estado"
  name="estado"
  options={estadoOptions}
  onchange={handleChange}
></c-custom-select-floating>
```

```javascript
get estadoOptions() {
  return [
    { label: 'Selecione...', value: '' },
    { label: 'Sao Paulo', value: 'SP' },
    { label: 'Rio de Janeiro', value: 'RJ' },
    { label: 'Minas Gerais', value: 'MG' }
  ];
}

handleChange(event) {
  const { value, name } = event.detail;
  console.log(name, value); // "estado", "SP"
}
```

### Com validacao

```javascript
const select = this.template.querySelector('c-custom-select-floating');
const isValid = select.validate(); // retorna true/false e exibe erro visual
select.clearError();               // limpa o estado de erro
select.setError();                 // forca estado de erro
```

### Definir valor programaticamente

```javascript
const select = this.template.querySelector('c-custom-select-floating');
select.value = 'SP';
```

## Propriedades (API)

| Propriedade | Tipo     | Padrao  | Descricao                                  |
|-------------|----------|---------|---------------------------------------------|
| `label`     | String   | `Label` | Texto do label flutuante                    |
| `name`      | String   | -       | Nome do campo                               |
| `value`     | String   | -       | Valor selecionado                           |
| `options`   | Array    | `[]`    | Lista de opcoes `[{ label, value }]`        |
| `required`  | Boolean  | `false` | Campo obrigatorio                           |
| `disabled`  | Boolean  | `false` | Campo desabilitado                          |
| `fieldId`   | String   | -       | ID customizado do select                    |

## Metodos Publicos

| Metodo         | Descricao                                  |
|----------------|--------------------------------------------|
| `validate()`   | Valida o campo e retorna `true`/`false`     |
| `clearError()` | Remove o estado de erro                     |
| `setError()`   | Forca o estado de erro                      |

## Eventos

| Evento   | Detail              | Descricao                          |
|----------|---------------------|------------------------------------|
| `change` | `{ value, name }`   | Disparado ao alterar a selecao     |
| `blur`   | `{ value, name }`   | Disparado ao perder foco           |

## Estrutura do Componente

```
customSelectFloating/
  customSelectFloating.html   # Template com select e label flutuante
  customSelectFloating.js     # Logica e validacao
  customSelectFloating.css    # Estilos do floating label
  customSelectFloating.xml    # Configuracao de metadata
```

## Licenca

MIT
