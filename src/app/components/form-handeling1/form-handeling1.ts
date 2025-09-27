import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-form-handeling1',
  imports: [FormsModule],
  templateUrl: './form-handeling1.html',
  styleUrl: './form-handeling1.css'
})
export class FormHandeling1 {

  user={email:"",password:""}

  onSubmit(form:NgForm)
  {
    console.log(form);
      console.log("Form Submitted",this.user);
  }

}
