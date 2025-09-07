
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { City, CityServiceCollection } from '../../city';
import { Business, BusinessBuilder } from '../../business';
import { BusinessEditUI } from '../../business/edit/business.edit'
import { BusinessDeleteUI } from '../../business/delete/business.delete'
import { BusinessOwnerProfile, BusinessOwnerProfileService } from '../../businessOwnerProfile';
import { Industry, IndustryService } from '../../industry';



@Component({
  selector: 'core-city-business-detail',
  templateUrl: './city-business.detail.html',
  styleUrls: ['./city-business.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    BusinessEditUI,        
    BusinessDeleteUI,
  ]
}) 
export class City_Business_DetailUI extends DetailUI<City, Business> {

  constructor(private serviceCollection: CityServiceCollection = inject(CityServiceCollection)) {
    super(serviceCollection.CollectionOfBusiness.bind(serviceCollection), inject(BusinessBuilder));
    this.currentInstance = new Business();
  }

  @Input()
  public set city(value: City) {
    this.masterInstance = { ...value };
    //this.currentInstance.city = { ...value };
    this.sourceInstance.city = { ...value };
  }

  public businessOwnerProfileLinker: ForeignkeyLinker<BusinessOwnerProfile> = new ForeignkeyLinker<BusinessOwnerProfile>(inject(BusinessOwnerProfileService), true);public industryLinker: ForeignkeyLinker<Industry> = new ForeignkeyLinker<Industry>(inject(IndustryService), true);

}
