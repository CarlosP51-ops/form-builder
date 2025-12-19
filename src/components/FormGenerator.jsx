// src/components/FormGenerator.jsx
import React, { useEffect, useState } from 'react';
import { useForm, FormProvider, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import FormField from './FormField';
import FormPreview from './FormPreview';
import { createFormSchema } from '../schemas/formSchema';
import { formFields } from '../data/formFields';
import './FormGenerator.css';

const FormGenerator = () => {
  const [dynamicFields, setDynamicFields] = useState(formFields);
  const [formData, setFormData] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  // Créer le schéma Zod basé sur les champs dynamiques
  const schema = createFormSchema(dynamicFields);

  // Initialiser react-hook-form avec Zod
  const methods = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange', // Validation à chaque changement
    defaultValues: getDefaultValues(dynamicFields)
  });

  // Observer les valeurs du formulaire en temps réel
  const watchedValues = useWatch({
    control: methods.control
  });

  // Fonction pour obtenir les valeurs par défaut
  function getDefaultValues(fields) {
    const defaults = {};
    fields.forEach(field => {
      if (field.defaultValue !== undefined) {
        defaults[field.name] = field.defaultValue;
      } else if (field.type === 'checkbox') {
        defaults[field.name] = false;
      } else if (field.type === 'select' && field.options) {
        defaults[field.name] = field.options[0]?.value || '';
      } else {
        defaults[field.name] = '';
      }
    });
    return defaults;
  }

  // Mettre à jour les champs conditionnels
  useEffect(() => {
    const filteredFields = formFields.filter(field => {
      if (!field.condition) return true;
      
      const watchedValue = watchedValues?.[field.condition.field];
      if (field.condition.show === true) {
        return watchedValue === field.condition.value;
      } else {
        return watchedValue !== field.condition.value;
      }
    });

    setDynamicFields(filteredFields);
  }, [watchedValues]);

  // Mettre à jour l'aperçu des données
  useEffect(() => {
    if (watchedValues) {
      setFormData(watchedValues);
    }
  }, [watchedValues]);

  // Soumission du formulaire
  const onSubmit = (data) => {
    console.log('Données soumises:', data);
    setSubmittedData(data);
    methods.reset();
    alert('Formulaire soumis avec succès !');
  };

  // Gestion des erreurs
  const onError = (errors) => {
    console.log('Erreurs:', errors);
  };

  // Ajouter un nouveau champ dynamiquement
  const addNewField = () => {
    const newField = {
      type: 'text',
      label: `Nouveau champ ${dynamicFields.length + 1}`,
      name: `newField${dynamicFields.length + 1}`,
      required: false,
      placeholder: 'Saisissez du texte'
    };

    const updatedFields = [...dynamicFields, newField];
    setDynamicFields(updatedFields);
    
    // Mettre à jour les valeurs par défaut dans le formulaire
    methods.setValue(newField.name, '');
  };

  // Rendu
  return (
    <div className="form-generator-container">
      <div className="form-section">
        <h1>Générateur de Formulaire Dynamique</h1>
        <p className="subtitle">
          Formulaire généré dynamiquement à partir d'un tableau d'objets
        </p>

        <div className="form-container">
          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit, onError)}>
              <div className="form-fields">
                {dynamicFields.map((field, index) => (
                  <FormField key={`${field.name}-${index}`} field={field} />
                ))}
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-btn">
                  Soumettre le formulaire
                </button>
                <button 
                  type="button" 
                  className="add-field-btn"
                  onClick={addNewField}
                >
                  + Ajouter un champ
                </button>
                <button 
                  type="button" 
                  className="reset-btn"
                  onClick={() => methods.reset()}
                >
                  Réinitialiser
                </button>
              </div>
            </form>
          </FormProvider>

          <div className="form-stats">
            <p>Champs: {dynamicFields.length}</p>
            <p>Champs requis: {dynamicFields.filter(f => f.required).length}</p>
            <p>Champs conditionnels: {formFields.filter(f => f.condition).length}</p>
          </div>
        </div>

        {submittedData && (
          <div className="submission-result">
            <h3>Dernière soumission:</h3>
            <pre>{JSON.stringify(submittedData, null, 2)}</pre>
          </div>
        )}
      </div>

      <div className="preview-section">
        <FormPreview data={formData} schema={schema} />
        
        <div className="performance-info">
          <h4>Pourquoi React Hook Form est plus performant?</h4>
          <ul>
            <li>✓ Utilise des "uncontrolled components" (références directes au DOM)</li>
            <li>✓ Pas de re-render global à chaque saisie</li>
            <li>✓ Validation isolée par champ</li>
            <li>✓ Meilleure performance sur les gros formulaires</li>
          </ul>

          <h4>Avantages de Zod:</h4>
          <ul>
            <li>✓ Schéma de validation unique</li>
            <li>✓ Messages d'erreur personnalisés</li>
            <li>✓ Typage TypeScript intégré</li>
            <li>✓ Validation côté client et serveur</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FormGenerator;