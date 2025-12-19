// src/data/formFields.js
export const formFields = [
  {
    type: 'text',
    label: 'Nom complet',
    name: 'fullName',
    required: true,
    placeholder: 'Entrez votre nom complet',
    validation: {
      minLength: 2,
      maxLength: 50
    }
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
    defaultValue: '',
    options: [
      { label: 'Sélectionnez un pays', value: '' },
      { label: 'France', value: 'fr' },
      { label: 'Belgique', value: 'be' },
      { label: 'Suisse', value: 'ch' },
      { label: 'Autre', value: 'other' }
    ],
    condition: {
      field: 'showOtherCountry',
      value: true,
      show: false
    }
  },
  {
    type: 'text',
    label: 'Autre pays',
    name: 'otherCountry',
    required: false,
    placeholder: 'Précisez votre pays',
    condition: {
      field: 'country',
      value: 'other',
      show: true
    }
  },
  {
    type: 'select',
    label: 'Type de compte',
    name: 'accountType',
    required: true,
    options: [
      { label: 'Particulier', value: 'personal' },
      { label: 'Professionnel', value: 'professional' },
      { label: 'Entreprise', value: 'business' }
    ]
  },
  {
    type: 'text',
    label: 'Nom de l\'entreprise',
    name: 'companyName',
    required: false,
    placeholder: 'Entrez le nom de votre entreprise',
    condition: {
      field: 'accountType',
      value: 'business',
      show: true
    }
  },
  {
    type: 'checkbox',
    label: 'J\'accepte les conditions générales',
    name: 'terms',
    required: true
  },
  {
    type: 'checkbox',
    label: 'S\'abonner à la newsletter',
    name: 'newsletter',
    required: false,
    defaultValue: true
  },
  {
    type: 'textarea',
    label: 'Message',
    name: 'message',
    required: false,
    placeholder: 'Votre message ici...',
    validation: {
      maxLength: 500
    }
  },
  {
    type: 'radio',
    label: 'Méthode de contact préférée',
    name: 'contactMethod',
    required: false,
    options: [
      { label: 'Email', value: 'email' },
      { label: 'Téléphone', value: 'phone' },
      { label: 'Courrier', value: 'mail' }
    ]
  },
  
{
  type: 'date',
  label: 'Date de naissance',
  name: 'birthDate',
  required: true
},
{
  type: 'range',
  label: 'Niveau de satisfaction',
  name: 'satisfaction',
  defaultValue: 50,
  min: 0,
  max: 100,
  step: 5
}
];