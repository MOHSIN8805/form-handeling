import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';

export function commonPasswordValidator(control:AbstractControl):ValidationErrors|null
{
  let commonPassword=["abcd","1234","password"]

  if(control.value && commonPassword.includes(control.value))
  {
    return {'commonPassword':true}
  }
  else
  {
    return null
  }
}

@Component({
  selector: 'app-form-handeling2',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './form-handeling2.html',
  styleUrl: './form-handeling2.css'
})
export class FormHandeling2 {

    userForm!:FormGroup;

    constructor(private formbuilder:FormBuilder)
    {
      this.userForm=this.formbuilder.group({
        name:['Mohsin',[Validators.required,Validators.minLength(3)]],
        email:['a@gmail.com',[Validators.required,Validators.email]],
        password:['',[Validators.required,commonPasswordValidator]]
      })
    }

    onSubmit()
    {
      console.log(this.userForm);
    }
}
