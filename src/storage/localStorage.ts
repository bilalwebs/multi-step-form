import type { FormData } from '../types/formTypes';

const STORAGE_KEY = 'nexe-form-data';
const SUBMISSION_KEY = 'nexe-form-submitted';

export function saveFormData(data: FormData): void {
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.warn('Failed to save form data:', error);
  }
}

export function loadFormData(): FormData | null {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return null;
    return JSON.parse(serialized) as FormData;
  } catch (error) {
    console.warn('Failed to load form data:', error);
    return null;
  }
}

export function clearFormData(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SUBMISSION_KEY);
  } catch (error) {
    console.warn('Failed to clear form data:', error);
  }
}

export function saveCurrentStep(step: number): void {
  try {
    localStorage.setItem('nexe-form-step', String(step));
  } catch {
    // silent
  }
}

export function loadCurrentStep(): number {
  try {
    const step = localStorage.getItem('nexe-form-step');
    return step ? parseInt(step, 10) : 1;
  } catch {
    return 1;
  }
}

export function markAsSubmitted(): void {
  try {
    localStorage.setItem(SUBMISSION_KEY, 'true');
  } catch {
    // silent
  }
}

export function isSubmitted(): boolean {
  try {
    return localStorage.getItem(SUBMISSION_KEY) === 'true';
  } catch {
    return false;
  }
}
