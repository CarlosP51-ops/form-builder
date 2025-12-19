// src/schemas/formSchema.js
import { z } from 'zod';

export const createFormSchema = (fields) => {
  const schemaObject = {};
  
  fields.forEach(field => {
    let fieldSchema;
    
    switch (field.type) {
      case 'email':
        fieldSchema = z.string().email('Email invalide');
        break;
      case 'password':
        fieldSchema = z.string()
          .min(8, 'Le mot de passe doit contenir au moins 8 caractères')
          .regex(/[A-Z]/, 'Doit contenir une majuscule')
          .regex(/[0-9]/, 'Doit contenir un chiffre');
        break;
      case 'number':
        fieldSchema = z.coerce.number();
        break;
      case 'checkbox':
        fieldSchema = z.boolean();
        break;
      // Dans formSchema.js
case 'date':
  fieldSchema = z.string().refine(val => !isNaN(Date.parse(val)), {
    message: 'Date invalide'
  });
  break;

case 'file':
  fieldSchema = z.instanceof(FileList).optional();
  break;
  
      default:
        fieldSchema = z.string();
    }
    
    if (field.required) {
      fieldSchema = fieldSchema.min(1, 'Ce champ est requis');
    }
    
    if (field.validation) {
      if (field.validation.minLength) {
        fieldSchema = fieldSchema.min(field.validation.minLength, 
          `Minimum ${field.validation.minLength} caractères`);
      }
      if (field.validation.maxLength) {
        fieldSchema = fieldSchema.max(field.validation.maxLength, 
          `Maximum ${field.validation.maxLength} caractères`);
      }
      if (field.validation.pattern) {
        fieldSchema = fieldSchema.regex(new RegExp(field.validation.pattern), 
          field.validation.patternMessage || 'Format invalide');
      }
    }
    
    schemaObject[field.name] = fieldSchema;
  });
  
  return z.object(schemaObject);
};

// Schéma pour les données du formulaire
export const formDataSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Titre requis'),
  description: z.string().optional(),
  fields: z.array(z.object({
    type: z.string(),
    label: z.string().min(1, 'Label requis'),
    name: z.string().min(1, 'Nom requis'),
    required: z.boolean().default(false),
    defaultValue: z.any().optional(),
    placeholder: z.string().optional(),
    options: z.array(z.object({
      label: z.string(),
      value: z.string()
    })).optional(),
    condition: z.object({
      field: z.string(),
      value: z.any(),
      show: z.boolean()
    }).optional().nullable(),
    validation: z.object({
      minLength: z.number().optional(),
      maxLength: z.number().optional(),
      pattern: z.string().optional(),
      patternMessage: z.string().optional()
    }).optional()
  }))
});