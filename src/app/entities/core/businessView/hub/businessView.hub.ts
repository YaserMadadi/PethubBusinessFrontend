

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { BusinessView, BusinessViewService } from '..';
import { BusinessViewEditUI } from '../edit/businessView.edit'
import { BusinessViewDeleteUI } from '../delete/businessView.delete'
import { Business } from '../../business';



@Component({
  selector: 'core-businessView-index',
  templateUrl: './businessView.hub.html',
  styleUrls: ['./businessView.hub.scss'],
  providers: [BusinessViewService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    BusinessViewEditUI,
    BusinessViewDeleteUI,
    LookupComponent,
  ]
})
export class BusinessViewHubUI extends HubUI<BusinessView> implements IHubUI<BusinessView> {

  constructor(public override service: BusinessViewService = inject(BusinessViewService)) {
    super(service);
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  بیزینس', () => this.navigateToUrl('/core/business')),
		];
  }

  public businessLinker: ForeignkeyLinker<Business>;

  

}
