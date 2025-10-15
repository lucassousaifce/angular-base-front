import {FormGroup} from '@angular/forms';
import {Injectable} from '@angular/core';

@Injectable({providedIn: 'root'})
export class FormService {
  applyApiValidationErrorsToForm(form: FormGroup, errorResponse: any): void {
    const apiErrors = errorResponse?.error?.details?.validation_errors;

    if (!apiErrors || !Array.isArray(apiErrors)) {
      return;
    }

    apiErrors.forEach((err: any) => {
      const control = form.get(err.field);

      if (control) {
        control.setErrors({ apiError: err.message });
        control.markAsTouched();  // 🔹 marca como tocado
        control.markAsDirty();    // 🔹 marca como modificado
        //control.updateValueAndValidity({ onlySelf: true }); // 🔹 força revalidação
      }
    });

    // 🔹 opcional: força revalidação do form todo
    //form.updateValueAndValidity();
  }

  applyErrorToField(form: FormGroup, fieldName: string, errorMessage: string): void {
    const control = form.get(fieldName);
    if (control) {
      control.setErrors({ apiError: errorMessage });
      control.markAsTouched();  // 🔹 marca como tocado
      control.markAsDirty();    // 🔹 marca como modificado
    }
  }
}




