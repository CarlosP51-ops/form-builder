// src/types/formTypes.js
export const FieldTypes = {
  TEXT: 'text',
  EMAIL: 'email',
  PASSWORD: 'password',
  SELECT: 'select',
  CHECKBOX: 'checkbox',
  TEXTAREA: 'textarea',
  RADIO: 'radio',
  DATE: 'date',
  RANGE: 'range',
  FILE: 'file',
  COLOR: 'color'
};

export const fieldSchema = {
  type: FieldTypes.TEXT,
  label: '',
  name: '',
  required: false,
  defaultValue: '',
  placeholder: '',
  options: [],
  condition: null,
  validation: {}
};

export const formSchema = {
  fields: [],
  submitText: 'Submit'
};