import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

// 1. Définir le schéma de validation avec Zod
const formSchema = z.object({
  fullName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
  country: z.string(),
  terms: z.boolean().refine(val => val === true, {
    message: 'Vous devez accepter les conditions'
  })
});

// 2. Définir les champs du formulaire de manière dynamique
const formFields = [
  {
    type: 'text',
    label: 'Nom complet',
    name: 'fullName',
    required: true,
    placeholder: 'Votre nom complet'
  },
  {
    type: 'email',
    label: 'Email',
    name: 'email',
    required: true,
    placeholder: 'exemple@email.com'
  },
  {
    type: 'password',
    label: 'Mot de passe',
    name: 'password',
    required: true,
    placeholder: 'Minimum 8 caractères'
  },
  {
    type: 'select',
    label: 'Pays',
    name: 'country',
    required: false,
    options: [
      { label: 'France', value: 'fr' },
      { label: 'Belgique', value: 'be' },
      { label: 'Suisse', value: 'ch' },
      { label: 'Autre', value: 'other' }
    ]
  }
];

function App() {
  const [submittedData, setSubmittedData] = useState(null);
  const [showOtherCountry, setShowOtherCountry] = useState(false);

  // 3. Initialiser React Hook Form avec Zod
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      country: 'fr',
      terms: false
    }
  });

  // 4. Observer la valeur du champ "country" pour gérer la logique conditionnelle
  const country = watch('country');

  // Mettre à jour l'affichage conditionnel quand le pays change
  React.useEffect(() => {
    setShowOtherCountry(country === 'other');
  }, [country]);

  // 5. Gérer la soumission du formulaire
  const onSubmit = (data) => {
    console.log('✅ Données soumises:', data);
    setSubmittedData(data);
    alert('Formulaire soumis avec succès !');
  };

  // 6. Composant pour afficher un champ
  const renderField = (field) => {
    const commonProps = {
      ...register(field.name),
      placeholder: field.placeholder || '',
      className: `form-field ${errors[field.name] ? 'error' : ''}`
    };

    switch (field.type) {
      case 'select':
        return (
          <select {...commonProps}>
            {field.options.map((option, index) => (
              <option key={index} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      default:
        return <input type={field.type} {...commonProps} />;
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🚀 Générateur de Formulaire Dynamique</h1>
        <p style={styles.subtitle}>React Hook Form + Zod + Data-driven</p>

        <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
          {/* 7. Générer les champs dynamiquement */}
          {formFields.map((field, index) => (
            <div key={index} style={styles.formGroup}>
              <label style={styles.label}>
                {field.label}
                {field.required && <span style={styles.required}> *</span>}
              </label>
              {renderField(field)}
              {errors[field.name] && (
                <span style={styles.error}>{errors[field.name].message}</span>
              )}
            </div>
          ))}

          {/* 8. Champ conditionnel pour "Autre" pays */}
          {showOtherCountry && (
            <div style={styles.formGroup}>
              <label style={styles.label}>Précisez votre pays</label>
              <input
                type="text"
                placeholder="Nom du pays"
                style={styles.input}
              />
            </div>
          )}

          {/* 9. Case à cocher pour les conditions */}
          <div style={styles.checkboxGroup}>
            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                {...register('terms')}
                style={styles.checkbox}
              />
              <span>J'accepte les conditions générales</span>
              <span style={styles.required}> *</span>
            </label>
            {errors.terms && (
              <span style={styles.error}>{errors.terms.message}</span>
            )}
          </div>

          {/* 10. Bouton de soumission */}
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              ...styles.button,
              ...(isSubmitting && styles.buttonDisabled)
            }}
          >
            {isSubmitting ? 'Envoi en cours...' : 'Soumettre le formulaire'}
          </button>
        </form>

        {/* 11. Aperçu des données soumises */}
        {submittedData && (
          <div style={styles.preview}>
            <h3 style={styles.previewTitle}>📋 Données soumises :</h3>
            <pre style={styles.previewCode}>
              {JSON.stringify(submittedData, null, 2)}
            </pre>
          </div>
        )}
      </div>

      {/* 12. Explications techniques */}
      <div style={styles.explanation}>
        <h3>✨ Fonctionnalités implémentées :</h3>
        <ul style={styles.list}>
          <li>
            <strong>✅ Architecture data-driven :</strong><br />
            Les champs sont générés à partir du tableau `formFields`
          </li>
          <li>
            <strong>✅ React Hook Form :</strong><br />
            Performances optimisées (pas de re-render global à chaque saisie)
          </li>
          <li>
            <strong>✅ Validation Zod :</strong><br />
            Schéma de validation avec messages d'erreur personnalisés
          </li>
          <li>
            <strong>✅ Champs conditionnels :</strong><br />
            Le champ "Autre pays" apparaît seulement si "Autre" est sélectionné
          </li>
        </ul>

        <h3 style={{ marginTop: '2rem' }}>📁 Structure des données :</h3>
        <pre style={styles.codeBlock}>
{`formFields = [
  {
    type: 'text',
    label: 'Nom complet',
    name: 'fullName',
    required: true
  },
  {
    type: 'select',
    label: 'Pays',
    name: 'country',
    options: [...]
  }
]`}
        </pre>
      </div>
    </div>
  );
}

// Styles CSS en ligne
const styles = {
  container: {
    minHeight: '100vh',
    padding: '2rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  card: {
    background: 'white',
    borderRadius: '16px',
    padding: '2.5rem',
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
    maxWidth: '800px',
    margin: '0 auto',
    marginBottom: '2rem'
  },
  title: {
    color: '#2d3748',
    fontSize: '2.5rem',
    marginBottom: '0.5rem',
    textAlign: 'center'
  },
  subtitle: {
    color: '#718096',
    fontSize: '1.1rem',
    textAlign: 'center',
    marginBottom: '2.5rem'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.75rem'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column'
  },
  label: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#4a5568',
    marginBottom: '0.5rem',
    display: 'flex',
    alignItems: 'center'
  },
  required: {
    color: '#e53e3e',
    marginLeft: '0.25rem'
  },
  input: {
    padding: '0.875rem 1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit'
  },
  select: {
    padding: '0.875rem 1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '1rem',
    background: 'white',
    fontFamily: 'inherit',
    cursor: 'pointer'
  },
  error: {
    color: '#e53e3e',
    fontSize: '0.875rem',
    marginTop: '0.5rem',
    fontWeight: '500'
  },
  checkboxGroup: {
    marginTop: '1rem',
    padding: '1rem',
    background: '#f7fafc',
    borderRadius: '10px',
    border: '2px solid #e2e8f0'
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    fontSize: '0.95rem',
    color: '#4a5568',
    cursor: 'pointer',
    fontWeight: '500'
  },
  checkbox: {
    width: '20px',
    height: '20px',
    cursor: 'pointer'
  },
  button: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '1rem 2rem',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginTop: '1rem',
    fontFamily: 'inherit'
  },
  buttonDisabled: {
    opacity: 0.7,
    cursor: 'not-allowed'
  },
  preview: {
    marginTop: '2.5rem',
    padding: '1.75rem',
    background: '#f7fafc',
    borderRadius: '12px',
    borderLeft: '6px solid #48bb78'
  },
  previewTitle: {
    color: '#2d3748',
    marginBottom: '1rem',
    fontSize: '1.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  previewCode: {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    fontSize: '0.9rem',
    overflowX: 'auto',
    fontFamily: 'monospace',
    border: '1px solid #e2e8f0'
  },
  explanation: {
    background: 'white',
    borderRadius: '16px',
    padding: '2.5rem',
    maxWidth: '800px',
    margin: '0 auto',
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
  },
  list: {
    listStyle: 'none',
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  },
  listItem: {
    padding: '1rem',
    background: '#f7fafc',
    borderRadius: '8px',
    borderLeft: '4px solid #667eea'
  },
  codeBlock: {
    background: '#1a202c',
    color: '#cbd5e0',
    padding: '1.5rem',
    borderRadius: '8px',
    fontSize: '0.9rem',
    overflowX: 'auto',
    fontFamily: 'monospace',
    marginTop: '1rem'
  }
};

export default App;