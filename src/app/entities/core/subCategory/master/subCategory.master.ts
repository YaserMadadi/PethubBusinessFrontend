import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { SubCategory, SubCategoryService } from '..';
import { SubCategory_Industry_DetailUI } from '../detail/subCategory-industry.detail';



@Component({
  selector: 'core-subCategory-master',
  templateUrl: './subCategory.master.html',
  styleUrls: ['./subCategory.master.scss'],
  providers: [
    SubCategoryService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //SubCategoryEditUI,        
    //SubCategoryDeleteUI,
    SubCategory_Industry_DetailUI
  ]
})
export class SubCategoryMasterUI extends MasterUI<SubCategory> implements IMasterUI<SubCategory> {

  constructor() {
    super(inject(SubCategoryService))
  }


}
