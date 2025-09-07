
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Business, BusinessServiceCollection } from '../../business';
import { Advertisement, AdvertisementBuilder } from '../../advertisement';
import { AdvertisementEditUI } from '../../advertisement/edit/advertisement.edit'
import { AdvertisementDeleteUI } from '../../advertisement/delete/advertisement.delete'



@Component({
  selector: 'core-business-advertisement-detail',
  templateUrl: './business-advertisement.detail.html',
  styleUrls: ['./business-advertisement.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    AdvertisementEditUI,        
    AdvertisementDeleteUI,
  ]
}) 
export class Business_Advertisement_DetailUI extends DetailUI<Business, Advertisement> {

  constructor(private serviceCollection: BusinessServiceCollection = inject(BusinessServiceCollection)) {
    super(serviceCollection.CollectionOfAdvertisement.bind(serviceCollection), inject(AdvertisementBuilder));
    this.currentInstance = new Advertisement();
  }

  @Input()
  public set business(value: Business) {
    this.masterInstance = { ...value };
    //this.currentInstance.business = { ...value };
    this.sourceInstance.business = { ...value };
  }

  

}
