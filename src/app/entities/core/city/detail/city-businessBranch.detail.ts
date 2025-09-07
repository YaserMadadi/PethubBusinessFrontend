
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { City, CityServiceCollection } from '../../city';
import { BusinessBranch, BusinessBranchBuilder } from '../../businessBranch';
import { BusinessBranchEditUI } from '../../businessBranch/edit/businessBranch.edit'
import { BusinessBranchDeleteUI } from '../../businessBranch/delete/businessBranch.delete'
import { Business, BusinessService } from '../../business';



@Component({
  selector: 'core-city-businessBranch-detail',
  templateUrl: './city-businessBranch.detail.html',
  styleUrls: ['./city-businessBranch.detail.scss'],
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
export class City_BusinessBranch_DetailUI extends DetailUI<City, BusinessBranch> {

  constructor(private serviceCollection: CityServiceCollection = inject(CityServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessBranch.bind(serviceCollection), inject(BusinessBranchBuilder));
    this.currentInstance = new BusinessBranch();
  }

  @Input()
  public set city(value: City) {
    this.masterInstance = { ...value };
    //this.currentInstance.city = { ...value };
    this.sourceInstance.city = { ...value };
  }

  public businessLinker: ForeignkeyLinker<Business> = new ForeignkeyLinker<Business>(inject(BusinessService), true);

}
