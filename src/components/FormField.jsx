// src/components/FormField.jsx
import React from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';

const FormField = ({ field }) => {
  const { control, formState: { errors } } = useFormContext();

  const renderField = () => {
    const commonProps = {
      id: field.name,
      placeholder: field.placeholder || '',
      className: `form-field ${errors[field.name] ? 'error' : ''}`,
      disabled: field.disabled || false
    };

    switch (field.type) {
      case 'select':
        return (
          <Controller
            name={field.name}
            control={control}
            defaultValue={field.defaultValue || ''}
            render={({ field: { onChange, value } }) => (
              <select 
                {...commonProps}
                value={value}
                onChange={onChange}
              >
                {field.options?.map((option, index) => (
                  <option key={index} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
          />
        );

      case 'textarea':
        return (
          <Controller
            name={field.name}
            control={control}
            defaultValue={field.defaultValue || ''}
            render={({ field: { onChange, value } }) => (
              <textarea
                {...commonProps}
                value={value}
                onChange={onChange}
                rows={field.rows || 4}
              />
            )}
          />
        );

      case 'checkbox':
        return (
          <Controller
            name={field.name}
            control={control}
            defaultValue={field.defaultValue || false}
            render={({ field: { onChange, value } }) => (
              <div className="checkbox-container">
                <input
                  type="checkbox"
                  id={field.name}
                  checked={value}
                  onChange={onChange}
                  className={errors[field.name] ? 'error' : ''}
                />
                <label htmlFor={field.name} className="checkbox-label">
                  {field.label}
                  {field.required && <span className="required">*</span>}
                </label>
              </div>
            )}
          />
        );

      case 'radio':
        return (
          <Controller
            name={field.name}
            control={control}
            defaultValue={field.defaultValue || ''}
            render={({ field: { onChange, value } }) => (
              <div className="radio-group">
                {field.options?.map((option, index) => (
                  <div key={index} className="radio-option">
                    <input
                      type="radio"
                      id={`${field.name}-${option.value}`}
                      name={field.name}
                      value={option.value}
                      checked={value === option.value}
                      onChange={onChange}
                    />
                    <label htmlFor={`${field.name}-${option.value}`}>
                      {option.label}
                    </label>
                  </div>
                ))}
              </div>
            )}
          />
        );
      // Dans FormField.jsx, ajoutez un nouveau cas dans le switch statement
case 'date':
  return (
    <Controller
      name={field.name}
      control={control}
      defaultValue={field.defaultValue || ''}
      render={({ field: { onChange, value } }) => (
        <input
          type="date"
          {...commonProps}
          value={value}
          onChange={onChange}
        />
      )}
    />
  );

case 'range':
  return (
    <Controller
      name={field.name}
      control={control}
      defaultValue={field.defaultValue || 50}
      render={({ field: { onChange, value } }) => (
        <div className="range-container">
          <input
            type="range"
            {...commonProps}
            value={value}
            onChange={onChange}
            min={field.min || 0}
            max={field.max || 100}
            step={field.step || 1}
          />
          <span className="range-value">{value}</span>
        </div>
      )}
    />
  );

      default:
        return (
          <Controller
            name={field.name}
            control={control}
            defaultValue={field.defaultValue || ''}
            render={({ field: { onChange, value } }) => (
              <input
                type={field.type}
                {...commonProps}
                value={value}
                onChange={onChange}
              />
            )}
          />
        );
    }
  };

  return (
    <div className={`form-group ${field.type === 'checkbox' || field.type === 'radio' ? 'no-label' : ''}`}>
      {(field.type !== 'checkbox' && field.type !== 'radio') && (
        <label htmlFor={field.name}>
          {field.label}
          {field.required && <span className="required">*</span>}
        </label>
      )}
      
      {renderField()}
      
      <ErrorMessage
        errors={errors}
        name={field.name}
        render={({ message }) => (
          <span className="error-message">{message}</span>
        )}
      />
    </div>
  );
};

export default FormField;