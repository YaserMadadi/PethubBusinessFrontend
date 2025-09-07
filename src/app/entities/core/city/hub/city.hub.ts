

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { City, CityService } from '..';
import { CityEditUI } from '../edit/city.edit'
import { CityDeleteUI } from '../delete/city.delete'
import { Province } from '../../province';
import { Business } from '../../business';
import { BusinessEditUI } from '../../business/edit/business.edit';
import { BusinessBranch } from '../../businessBranch';
import { BusinessBranchEditUI } from '../../businessBranch/edit/businessBranch.edit';



@Component({
  selector: 'core-city-index',
  templateUrl: './city.hub.html',
  styleUrls: ['./city.hub.scss'],
  providers: [CityService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    CityEditUI,
    CityDeleteUI,
    LookupComponent,
		BusinessEditUI,
		BusinessBranchEditUI,
  ]
})
export class CityHubUI extends HubUI<City> implements IHubUI<City> {

  constructor(public override service: CityService = inject(CityService)) {
    super(service);
    this.provinceLinker = new ForeignkeyLinker<Province>(this.service.provinceService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  بیزینس', () => this.onAddBusiness()),
			new DropdownMenuItem('افزودن  شعب بیزینس', () => this.onAddBusinessBranch()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  استان', () => this.navigateToUrl('/core/province')),
		];
  }

  public provinceLinker: ForeignkeyLinker<Province>;

  
  @ViewChild('businessEditUI')
  public businessEditUI!: BusinessEditUI;

  onAddBusiness() {
    let business = new Business();
    business.city = this.currentInstance;
    this.businessEditUI.Show(business);
  }


	
  @ViewChild('businessBranchEditUI')
  public businessBranchEditUI!: BusinessBranchEditUI;

  onAddBusinessBranch() {
    let businessBranch = new BusinessBranch();
    businessBranch.city = this.currentInstance;
    this.businessBranchEditUI.Show(businessBranch);
  }


}
