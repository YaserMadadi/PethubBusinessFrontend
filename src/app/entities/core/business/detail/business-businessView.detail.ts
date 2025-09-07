
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Business, BusinessServiceCollection } from '../../business';
import { BusinessView, BusinessViewBuilder } from '../../businessView';
import { BusinessViewEditUI } from '../../businessView/edit/businessView.edit'
import { BusinessViewDeleteUI } from '../../businessView/delete/businessView.delete'



@Component({
  selector: 'core-business-businessView-detail',
  templateUrl: './business-businessView.detail.html',
  styleUrls: ['./business-businessView.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    BusinessViewEditUI,        
    BusinessViewDeleteUI,
  ]
}) 
export class Business_BusinessView_DetailUI extends DetailUI<Business, BusinessView> {

  constructor(private serviceCollection: BusinessServiceCollection = inject(BusinessServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessView.bind(serviceCollection), inject(BusinessViewBuilder));
    this.currentInstance = new BusinessView();
  }

  @Input()
  public set business(value: Business) {
    this.masterInstance = { ...value };
    //this.currentInstance.business = { ...value };
    this.sourceInstance.business = { ...value };
  }

  

}
