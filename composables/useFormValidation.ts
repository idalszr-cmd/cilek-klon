export type Rule = (value: string) => string | true

export const validators = {
  required: (message = 'Bu alan zorunlu.'): Rule => (value) => value.trim() !== '' || message,
  email: (message = 'Geçerli bir e-posta adresi girin.'): Rule => (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || message,
  pattern: (regex: RegExp, message: string): Rule => (value) => regex.test(value.trim()) || message,
  minLength: (length: number, message?: string): Rule => (value) =>
    value.length >= length || (message ?? `En az ${length} karakter olmalı.`),
}

export const useFormValidation = <T extends Record<string, string>>(
  initial: T,
  schema: Partial<Record<keyof T & string, Rule[]>>,
) => {
  const values = reactive({ ...initial }) as T
  const errors = ref<Record<string, string>>({})

  const validateField = (key: keyof T & string): boolean => {
    const next = { ...errors.value }
    delete next[key]
    errors.value = next

    for (const rule of schema[key] ?? []) {
      const result = rule(values[key])
      if (result !== true) {
        errors.value = { ...errors.value, [key]: result }
        return false
      }
    }
    return true
  }

  const validate = (): boolean => {
    const keys = Object.keys(schema) as (keyof T & string)[]
    return keys.map((key) => validateField(key)).every(Boolean)
  }

  return { values, errors, validateField, validate }
}
