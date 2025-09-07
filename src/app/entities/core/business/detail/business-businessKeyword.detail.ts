
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Business, BusinessServiceCollection } from '../../business';
import { BusinessKeyword, BusinessKeywordBuilder } from '../../businessKeyword';
import { BusinessKeywordEditUI } from '../../businessKeyword/edit/businessKeyword.edit'
import { BusinessKeywordDeleteUI } from '../../businessKeyword/delete/businessKeyword.delete'



@Component({
  selector: 'core-business-businessKeyword-detail',
  templateUrl: './business-businessKeyword.detail.html',
  styleUrls: ['./business-businessKeyword.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    BusinessKeywordEditUI,        
    BusinessKeywordDeleteUI,
  ]
}) 
export class Business_BusinessKeyword_DetailUI extends DetailUI<Business, BusinessKeyword> {

  constructor(private serviceCollection: BusinessServiceCollection = inject(BusinessServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessKeyword.bind(serviceCollection), inject(BusinessKeywordBuilder));
    this.currentInstance = new BusinessKeyword();
  }

  @Input()
  public set business(value: Business) {
    this.masterInstance = { ...value };
    //this.currentInstance.business = { ...value };
    this.sourceInstance.business = { ...value };
  }

  

}
