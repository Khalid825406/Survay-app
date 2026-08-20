import React from 'react';
import { Control, FieldPath, FieldValues, RegisterOptions, useController } from 'react-hook-form';
import { Input, InputProps } from './Input';

interface FormTextInputProps<TFieldValues extends FieldValues>
  extends Omit<InputProps, 'value' | 'onChangeText' | 'error'> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  rules?: RegisterOptions<TFieldValues>;
}

/** react-hook-form-bound version of Input, wired via useController. */
export function FormTextInput<TFieldValues extends FieldValues>({
  control,
  name,
  rules,
  ...inputProps
}: FormTextInputProps<TFieldValues>) {
  const {
    field: { value, onChange, onBlur },
    fieldState: { error },
  } = useController({ control, name, rules });

  return (
    <Input
      {...inputProps}
      value={value as string}
      onChangeText={onChange}
      onBlur={onBlur}
      error={error?.message}
    />
  );
}
