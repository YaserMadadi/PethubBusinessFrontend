
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Industry, IndustryServiceCollection } from '../../industry';
import { Business, BusinessBuilder } from '../../business';
import { BusinessEditUI } from '../../business/edit/business.edit'
import { BusinessDeleteUI } from '../../business/delete/business.delete'
import { BusinessOwnerProfile, BusinessOwnerProfileService } from '../../businessOwnerProfile';
import { City, CityService } from '../../city';



@Component({
  selector: 'core-industry-business-detail',
  templateUrl: './industry-business.detail.html',
  styleUrls: ['./industry-business.detail.scss'],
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
export class Industry_Business_DetailUI extends DetailUI<Industry, Business> {

  constructor(private serviceCollection: IndustryServiceCollection = inject(IndustryServiceCollection)) {
    super(serviceCollection.CollectionOfBusiness.bind(serviceCollection), inject(BusinessBuilder));
    this.currentInstance = new Business();
  }

  @Input()
  public set industry(value: Industry) {
    this.masterInstance = { ...value };
    //this.currentInstance.industry = { ...value };
    this.sourceInstance.industry = { ...value };
  }

  public businessOwnerProfileLinker: ForeignkeyLinker<BusinessOwnerProfile> = new ForeignkeyLinker<BusinessOwnerProfile>(inject(BusinessOwnerProfileService), true);public cityLinker: ForeignkeyLinker<City> = new ForeignkeyLinker<City>(inject(CityService), true);

}
