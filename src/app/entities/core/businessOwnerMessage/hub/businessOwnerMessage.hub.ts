

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { BusinessOwnerMessage, BusinessOwnerMessageService } from '..';
import { BusinessOwnerMessageEditUI } from '../edit/businessOwnerMessage.edit'
import { BusinessOwnerMessageDeleteUI } from '../delete/businessOwnerMessage.delete'
import { BusinessOwnerProfile } from '../../businessOwnerProfile';
import { MessageType } from '../../../app/messageType';



@Component({
  selector: 'core-businessOwnerMessage-index',
  templateUrl: './businessOwnerMessage.hub.html',
  styleUrls: ['./businessOwnerMessage.hub.scss'],
  providers: [BusinessOwnerMessageService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    BusinessOwnerMessageEditUI,
    BusinessOwnerMessageDeleteUI,
    LookupComponent,
  ]
})
export class BusinessOwnerMessageHubUI extends HubUI<BusinessOwnerMessage> implements IHubUI<BusinessOwnerMessage> {

  constructor(public override service: BusinessOwnerMessageService = inject(BusinessOwnerMessageService)) {
    super(service);
    this.businessOwnerProfileLinker = new ForeignkeyLinker<BusinessOwnerProfile>(this.service.businessOwnerProfileService, true);
		this.messageTypeLinker = new ForeignkeyLinker<MessageType>(this.service.messageTypeService, false);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  پروفایل صاحب بیزینس', () => this.navigateToUrl('/core/businessOwnerProfile')),
			new DropdownMenuItem('مدیریت  نوع پیام', () => this.navigateToUrl('/app/messageType')),
		];
  }

  public businessOwnerProfileLinker: ForeignkeyLinker<BusinessOwnerProfile>;

	public messageTypeLinker: ForeignkeyLinker<MessageType>;

  

}
