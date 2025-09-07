

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { BusinessContact, BusinessContactService } from '..';
import { BusinessContactEditUI } from '../edit/businessContact.edit'
import { BusinessContactDeleteUI } from '../delete/businessContact.delete'
import { Business } from '../../business';
import { ContactType } from '../../contactType';



@Component({
  selector: 'core-businessContact-index',
  templateUrl: './businessContact.hub.html',
  styleUrls: ['./businessContact.hub.scss'],
  providers: [BusinessContactService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    BusinessContactEditUI,
    BusinessContactDeleteUI,
    LookupComponent,
  ]
})
export class BusinessContactHubUI extends HubUI<BusinessContact> implements IHubUI<BusinessContact> {

  constructor(public override service: BusinessContactService = inject(BusinessContactService)) {
    super(service);
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);
		this.contactTypeLinker = new ForeignkeyLinker<ContactType>(this.service.contactTypeService, false);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  بیزینس', () => this.navigateToUrl('/core/business')),
			new DropdownMenuItem('مدیریت  نوع کانال ارتباطی', () => this.navigateToUrl('/core/contactType')),
		];
  }

  public businessLinker: ForeignkeyLinker<Business>;

	public contactTypeLinker: ForeignkeyLinker<ContactType>;

  

}
