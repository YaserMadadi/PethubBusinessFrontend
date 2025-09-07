
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { SubCategory, SubCategoryServiceCollection } from '../../subCategory';
import { Industry, IndustryBuilder } from '../../industry';
import { IndustryEditUI } from '../../industry/edit/industry.edit'
import { IndustryDeleteUI } from '../../industry/delete/industry.delete'



@Component({
  selector: 'core-subCategory-industry-detail',
  templateUrl: './subCategory-industry.detail.html',
  styleUrls: ['./subCategory-industry.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    IndustryEditUI,        
    IndustryDeleteUI,
  ]
}) 
export class SubCategory_Industry_DetailUI extends DetailUI<SubCategory, Industry> {

  constructor(private serviceCollection: SubCategoryServiceCollection = inject(SubCategoryServiceCollection)) {
    super(serviceCollection.CollectionOfIndustry.bind(serviceCollection), inject(IndustryBuilder));
    this.currentInstance = new Industry();
  }

  @Input()
  public set subCategory(value: SubCategory) {
    this.masterInstance = { ...value };
    //this.currentInstance.subCategory = { ...value };
    this.sourceInstance.subCategory = { ...value };
  }

  

}
