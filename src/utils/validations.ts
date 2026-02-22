export type ProductFormErrors = {
  id?: string;
  name?: string;
  description?: string;
  logo?: string;
  date_release?: string;
  date_revision?: string;
};

function parseDate(value: string): Date | null {
  const parts = value.split('-').map(part => Number(part));
  if (parts.length !== 3) {
    return null;
  }
  const [year, month, day] = parts;
  if (!year || !month || !day) {
    return null;
  }
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  date.setHours(0, 0, 0, 0);
  return date;
}

export function validateProductId(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'ID requerido';
  }
  if (trimmed.length < 3 || trimmed.length > 10) {
    return 'ID debe tener entre 3 y 10 caracteres';
  }
  return undefined;
}

export function validateProductName(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Nombre requerido';
  }
  if (trimmed.length < 5 || trimmed.length > 100) {
    return 'Nombre debe tener entre 5 y 100 caracteres';
  }
  return undefined;
}

export function validateProductDescription(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Descripción requerida';
  }
  if (trimmed.length < 10 || trimmed.length > 200) {
    return 'Descripción debe tener entre 10 y 200 caracteres';
  }
  return undefined;
}

export function validateProductLogo(value: string): string | undefined {
  if (!value.trim()) {
    return 'Logo requerido';
  }
  return undefined;
}

export function validateReleaseDate(value: string): string | undefined {
  const date = parseDate(value);
  if (!date) {
    return 'Fecha de liberación inválida';
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (date.getTime() < today.getTime()) {
    return 'Fecha de liberación debe ser hoy o futura';
  }
  return undefined;
}

export function validateRevisionDate(
  value: string,
  releaseValue: string,
): string | undefined {
  const revision = parseDate(value);
  const release = parseDate(releaseValue);
  if (!revision || !release) {
    return 'Fecha de revisión inválida';
  }
  const expected = new Date(release);
  expected.setFullYear(expected.getFullYear() + 1);
  if (
    revision.getFullYear() !== expected.getFullYear() ||
    revision.getMonth() !== expected.getMonth() ||
    revision.getDate() !== expected.getDate()
  ) {
    return 'Fecha de revisión debe ser exactamente un año después';
  }
  return undefined;
}

export function validateProductForm(input: {
  id: string;
  name: string;
  description: string;
  logo: string;
  date_release: string;
  date_revision: string;
}): { isValid: boolean; errors: ProductFormErrors } {
  const errors: ProductFormErrors = {};

  const idError = validateProductId(input.id);
  if (idError) {
    errors.id = idError;
  }

  const nameError = validateProductName(input.name);
  if (nameError) {
    errors.name = nameError;
  }

  const descriptionError = validateProductDescription(input.description);
  if (descriptionError) {
    errors.description = descriptionError;
  }

  const logoError = validateProductLogo(input.logo);
  if (logoError) {
    errors.logo = logoError;
  }

  const releaseError = validateReleaseDate(input.date_release);
  if (releaseError) {
    errors.date_release = releaseError;
  }

  const revisionError = validateRevisionDate(
    input.date_revision,
    input.date_release,
  );
  if (revisionError) {
    errors.date_revision = revisionError;
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}
