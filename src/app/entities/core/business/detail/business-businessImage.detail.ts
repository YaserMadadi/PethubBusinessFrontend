
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Business, BusinessServiceCollection } from '../../business';
import { BusinessImage, BusinessImageBuilder } from '../../businessImage';
import { BusinessImageEditUI } from '../../businessImage/edit/businessImage.edit'
import { BusinessImageDeleteUI } from '../../businessImage/delete/businessImage.delete'



@Component({
  selector: 'core-business-businessImage-detail',
  templateUrl: './business-businessImage.detail.html',
  styleUrls: ['./business-businessImage.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    BusinessImageEditUI,        
    BusinessImageDeleteUI,
  ]
}) 
export class Business_BusinessImage_DetailUI extends DetailUI<Business, BusinessImage> {

  constructor(private serviceCollection: BusinessServiceCollection = inject(BusinessServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessImage.bind(serviceCollection), inject(BusinessImageBuilder));
    this.currentInstance = new BusinessImage();
  }

  @Input()
  public set business(value: Business) {
    this.masterInstance = { ...value };
    //this.currentInstance.business = { ...value };
    this.sourceInstance.business = { ...value };
  }

  

}
