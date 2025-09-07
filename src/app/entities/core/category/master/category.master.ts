import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Category, CategoryService } from '..';
import { Category_SubCategory_DetailUI } from '../detail/category-subCategory.detail';



@Component({
  selector: 'core-category-master',
  templateUrl: './category.master.html',
  styleUrls: ['./category.master.scss'],
  providers: [
    CategoryService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //CategoryEditUI,        
    //CategoryDeleteUI,
    Category_SubCategory_DetailUI
  ]
})
export class CategoryMasterUI extends MasterUI<Category> implements IMasterUI<Category> {

  constructor() {
    super(inject(CategoryService))
  }


}
