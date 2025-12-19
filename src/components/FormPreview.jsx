// src/components/FormPreview.jsx
import React from 'react';

const FormPreview = ({ data, schema }) => {
  const formatValue = (value) => {
    if (value === null || value === undefined) return 'null';
    if (typeof value === 'object') return JSON.stringify(value, null, 2);
    if (typeof value === 'boolean') return value ? 'true' : 'false';
    return value;
  };

  const validateField = (name, value) => {
    try {
      const fieldSchema = schema.shape[name];
      if (fieldSchema) {
        fieldSchema.parse(value);
        return { isValid: true, error: null };
      }
      return { isValid: true, error: null };
    } catch (error) {
      return { isValid: false, error: error.errors[0]?.message };
    }
  };

  return (
    <div className="form-preview">
      <h3>Aperçu des données</h3>
      <div className="preview-content">
        <pre>
          {JSON.stringify(data, null, 2)}
        </pre>
        
        <div className="validation-status">
          <h4>Validation en temps réel:</h4>
          {Object.entries(data).map(([key, value]) => {
            const validation = validateField(key, value);
            return (
              <div key={key} className={`validation-item ${validation.isValid ? 'valid' : 'invalid'}`}>
                <span className="field-name">{key}:</span>
                <span className="field-value">{formatValue(value)}</span>
                {!validation.isValid && (
                  <span className="field-error"> - {validation.error}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FormPreview;