

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { BusinessBranch, BusinessBranchService } from '..';
import { BusinessBranchEditUI } from '../edit/businessBranch.edit'
import { BusinessBranchDeleteUI } from '../delete/businessBranch.delete'
import { Business } from '../../business';
import { City } from '../../city';



@Component({
  selector: 'core-businessBranch-index',
  templateUrl: './businessBranch.hub.html',
  styleUrls: ['./businessBranch.hub.scss'],
  providers: [BusinessBranchService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    BusinessBranchEditUI,
    BusinessBranchDeleteUI,
    LookupComponent,
  ]
})
export class BusinessBranchHubUI extends HubUI<BusinessBranch> implements IHubUI<BusinessBranch> {

  constructor(public override service: BusinessBranchService = inject(BusinessBranchService)) {
    super(service);
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);
		this.cityLinker = new ForeignkeyLinker<City>(this.service.cityService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  بیزینس', () => this.navigateToUrl('/core/business')),
			new DropdownMenuItem('مدیریت  شهر', () => this.navigateToUrl('/core/city')),
		];
  }

  public businessLinker: ForeignkeyLinker<Business>;

	public cityLinker: ForeignkeyLinker<City>;

  

}
