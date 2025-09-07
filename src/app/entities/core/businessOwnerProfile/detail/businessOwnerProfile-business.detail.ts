
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { BusinessOwnerProfile, BusinessOwnerProfileServiceCollection } from '../../businessOwnerProfile';
import { Business, BusinessBuilder } from '../../business';
import { BusinessEditUI } from '../../business/edit/business.edit'
import { BusinessDeleteUI } from '../../business/delete/business.delete'
import { City, CityService } from '../../city';
import { Industry, IndustryService } from '../../industry';



@Component({
  selector: 'core-businessOwnerProfile-business-detail',
  templateUrl: './businessOwnerProfile-business.detail.html',
  styleUrls: ['./businessOwnerProfile-business.detail.scss'],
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
export class BusinessOwnerProfile_Business_DetailUI extends DetailUI<BusinessOwnerProfile, Business> {

  constructor(private serviceCollection: BusinessOwnerProfileServiceCollection = inject(BusinessOwnerProfileServiceCollection)) {
    super(serviceCollection.CollectionOfBusiness.bind(serviceCollection), inject(BusinessBuilder));
    this.currentInstance = new Business();
  }

  @Input()
  public set businessOwnerProfile(value: BusinessOwnerProfile) {
    this.masterInstance = { ...value };
    //this.currentInstance.businessOwnerProfile = { ...value };
    this.sourceInstance.businessOwnerProfile = { ...value };
  }

  public cityLinker: ForeignkeyLinker<City> = new ForeignkeyLinker<City>(inject(CityService), true);public industryLinker: ForeignkeyLinker<Industry> = new ForeignkeyLinker<Industry>(inject(IndustryService), true);

}
