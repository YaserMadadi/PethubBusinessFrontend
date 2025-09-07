

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { SubCategory, SubCategoryService } from '..';
import { Category } from '../../category';



@Component({
  selector: 'core-subCategory-edit',
  templateUrl: './subCategory.edit.html',
  styleUrls: ['./subCategory.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class SubCategoryEditUI extends EditUI<SubCategory> {
    
  constructor(public override service: SubCategoryService = inject(SubCategoryService )) {
    super(service); 
    this.categoryLinker = new ForeignkeyLinker<Category>(this.service.categoryService, true);
  }

  @Input() 
  set categoryLocked(value: boolean) {
    this.categoryLinker.locked = value;
  }

  public categoryLinker: ForeignkeyLinker<Category>;

}
