
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Category, CategoryServiceCollection } from '../../category';
import { SubCategory, SubCategoryBuilder } from '../../subCategory';
import { SubCategoryEditUI } from '../../subCategory/edit/subCategory.edit'
import { SubCategoryDeleteUI } from '../../subCategory/delete/subCategory.delete'



@Component({
  selector: 'core-category-subCategory-detail',
  templateUrl: './category-subCategory.detail.html',
  styleUrls: ['./category-subCategory.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    SubCategoryEditUI,        
    SubCategoryDeleteUI,
  ]
}) 
export class Category_SubCategory_DetailUI extends DetailUI<Category, SubCategory> {

  constructor(private serviceCollection: CategoryServiceCollection = inject(CategoryServiceCollection)) {
    super(serviceCollection.CollectionOfSubCategory.bind(serviceCollection), inject(SubCategoryBuilder));
    this.currentInstance = new SubCategory();
  }

  @Input()
  public set category(value: Category) {
    this.masterInstance = { ...value };
    //this.currentInstance.category = { ...value };
    this.sourceInstance.category = { ...value };
  }

  

}
