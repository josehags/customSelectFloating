import { LightningElement, api, track } from 'lwc';

export default class CustomSelectFloating extends LightningElement {
  @api label = 'Label';
  @api name;
  @api required = false;
  @api disabled = false;
  @api options = [];
  _value = '';

  @api
  get value() {
    return this._value;
  }
  set value(val) {
    this._value = val || '';
    this.currentValue = this._value;
    this.hasContent = !!this._value;

    // Se já estiver renderizado, atualizar o select diretamente
    if (this._isRendered) {
      this.updateSelectValue();
    }
  }

  @api fieldId;

  @track hasFocus = false;
  @track hasContent = false;
  @track currentValue = '';
  @track hasError = false;
  _isRendered = false;

  connectedCallback() {
    // Inicializar o valor atual com o valor recebido
    this.currentValue = this._value || '';
    this.hasContent = true;
  }

  renderedCallback() {
    this._isRendered = true;
    this.updateSelectValue();
  }

  updateSelectValue() {
    try {
      const selectElement = this.template.querySelector('select');
      if (selectElement && this.currentValue) {
        selectElement.value = this.currentValue;
      }
    } catch (error) {
      console.error('Erro ao atualizar select:', error);
    }
  }

  handleFocus() {
    this.hasFocus = true;
  }

  handleBlur() {
    this.hasFocus = false;

    // Disparar evento de blur para o componente pai
    const blurEvent = new CustomEvent('blur', {
      detail: {
        value: this.currentValue,
        name: this.name
      }
    });
    this.dispatchEvent(blurEvent);
  }

  handleChange(event) {
    this.currentValue = event.target.value;
    this._value = this.currentValue;

    // Disparar evento de alteração para o componente pai
    const changeEvent = new CustomEvent('change', {
      detail: {
        value: this.currentValue,
        name: this.name
      }
    });
    this.dispatchEvent(changeEvent);
  }

  // Métodos de validação
  @api
  validate() {
    if (this.required && (!this.currentValue || this.currentValue === '')) {
      this.hasError = true;
      return false;
    }
    this.hasError = false;
    return true;
  }

  @api
  clearError() {
    this.hasError = false;
  }

  @api
  setError() {
    this.hasError = true;
  }

  get wrapperClass() {
    let classes = ['outlined-select-wrapper'];
    if (this.hasError) classes.push('error');
    return classes.join(' ');
  }

  get labelClass() {
    let classes = ['label', 'active']; // 'active' sempre ativo para selects
    if (this.required) classes.push('required');
    if (this.hasError) classes.push('error');
    return classes.join(' ');
  }

  get inputId() {
    return this.fieldId || `select-${this.label.replace(/\s+/g, '-').toLowerCase()}`;
  }
}