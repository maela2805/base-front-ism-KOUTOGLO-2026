import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PatientRequest } from 'src/app/core/models/patient.model';

@Component({
  selector: 'app-create-account',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './create-account.component.html',
  styleUrl: './create-account.component.scss'
})
export class CreateAccountComponent {
  patientForm:FormGroup;
  submitted: boolean = false;
  constructor(private fb:FormBuilder){
    this.patientForm = this.fb.group({
    name: ['', [Validators.required,Validators.minLength(5)]],
    telephone: ['', [Validators.required,Validators.pattern(/^(77|78|76)[0-9]{7}$/)]],
    adresse: ['', [Validators.required]],
    antecedent: [''],
    email: ['', [Validators.required,Validators.email]],
    password: ['', [Validators.required,Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  });
  }

  get f(){
    return this.patientForm.controls;
  }
  
  onSubmit():void{
    if (this.patientForm.valid) {
      this.submitted = true;
      const patientData:PatientRequest=this.patientForm.value;
      alert("Patient créé avec succes");
    }
  }

  isFieldInvalid(fieldName: string,): boolean {
    const fieldCtrl = this.f[fieldName];
    return !!(fieldCtrl && fieldCtrl.invalid && (fieldCtrl.dirty || fieldCtrl.touched));
  }
  
}
