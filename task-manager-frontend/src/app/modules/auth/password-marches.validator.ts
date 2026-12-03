import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordMatchValidator(passwordField: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {

    const password = control.parent?.get(passwordField)?.value;
    const confirm = control.value;

    if (!password || !confirm) {
      return null;
    }

    return password === confirm
      ? null
      : { passwordMismatch: true };
  };
}
