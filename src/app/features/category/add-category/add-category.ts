import { Component } from '@angular/core';
import { ReactiveFormsModule,FormGroup,FormControl } from '@angular/forms';

@Component({
  selector: 'app-add-category',
  imports: [ReactiveFormsModule],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css',
})
export class AddCategory {
// 1) Import ReactiveFormsModule
// 2) FormGroup and FormControl

addCategoryForm = new FormGroup({
  name: new FormControl<string>('',{ nonNullable: true }),
  url: new FormControl<string>('',{ nonNullable: true })
});

onSubmit(){
  console.log(this.addCategoryForm.value);
}
}
