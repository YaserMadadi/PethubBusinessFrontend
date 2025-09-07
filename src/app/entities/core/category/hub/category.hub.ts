

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Category, CategoryService } from '..';
import { CategoryEditUI } from '../edit/category.edit'
import { CategoryDeleteUI } from '../delete/category.delete'
import { SubCategory } from '../../subCategory';
import { SubCategoryEditUI } from '../../subCategory/edit/subCategory.edit';



@Component({
  selector: 'core-category-index',
  templateUrl: './category.hub.html',
  styleUrls: ['./category.hub.scss'],
  providers: [CategoryService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    CategoryEditUI,
    CategoryDeleteUI,
    SubCategoryEditUI,
  ]
})
export class CategoryHubUI extends HubUI<Category> implements IHubUI<Category> {

  constructor(public override service: CategoryService = inject(CategoryService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  زیرگروه بیزینس', () => this.onAddSubCategory()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('subCategoryEditUI')
  public subCategoryEditUI!: SubCategoryEditUI;

  onAddSubCategory() {
    let subCategory = new SubCategory();
    subCategory.category = this.currentInstance;
    this.subCategoryEditUI.Show(subCategory);
  }


}
