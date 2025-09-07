
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Business, BusinessServiceCollection } from '../../business';
import { BusinessBranch, BusinessBranchBuilder } from '../../businessBranch';
import { BusinessBranchEditUI } from '../../businessBranch/edit/businessBranch.edit'
import { BusinessBranchDeleteUI } from '../../businessBranch/delete/businessBranch.delete'
import { City, CityService } from '../../city';



@Component({
  selector: 'core-business-businessBranch-detail',
  templateUrl: './business-businessBranch.detail.html',
  styleUrls: ['./business-businessBranch.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    BusinessBranchEditUI,        
    BusinessBranchDeleteUI,
  ]
}) 
export class Business_BusinessBranch_DetailUI extends DetailUI<Business, BusinessBranch> {

  constructor(private serviceCollection: BusinessServiceCollection = inject(BusinessServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessBranch.bind(serviceCollection), inject(BusinessBranchBuilder));
    this.currentInstance = new BusinessBranch();
  }

  @Input()
  public set business(value: Business) {
    this.masterInstance = { ...value };
    //this.currentInstance.business = { ...value };
    this.sourceInstance.business = { ...value };
  }

  public cityLinker: ForeignkeyLinker<City> = new ForeignkeyLinker<City>(inject(CityService), true);

}
