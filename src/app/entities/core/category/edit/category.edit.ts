

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Category, CategoryService } from '..';



@Component({
  selector: 'core-category-edit',
  templateUrl: './category.edit.html',
  styleUrls: ['./category.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    
    EditButtons,
  ]
})
export class CategoryEditUI extends EditUI<Category> {
    
  constructor(public override service: CategoryService = inject(CategoryService )) {
    super(service); 
    
  }

  

  

}
