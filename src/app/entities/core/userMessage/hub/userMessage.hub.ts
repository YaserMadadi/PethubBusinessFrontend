

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { UserMessage, UserMessageService } from '..';
import { UserMessageEditUI } from '../edit/userMessage.edit'
import { UserMessageDeleteUI } from '../delete/userMessage.delete'
import { MessageType } from '../../../app/messageType';
import { UserProfile } from '../../userProfile';



@Component({
  selector: 'core-userMessage-index',
  templateUrl: './userMessage.hub.html',
  styleUrls: ['./userMessage.hub.scss'],
  providers: [UserMessageService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    UserMessageEditUI,
    UserMessageDeleteUI,
    LookupComponent,
  ]
})
export class UserMessageHubUI extends HubUI<UserMessage> implements IHubUI<UserMessage> {

  constructor(public override service: UserMessageService = inject(UserMessageService)) {
    super(service);
    this.messageTypeLinker = new ForeignkeyLinker<MessageType>(this.service.messageTypeService, false);
		this.userProfileLinker = new ForeignkeyLinker<UserProfile>(this.service.userProfileService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  نوع پیام', () => this.navigateToUrl('/app/messageType')),
			new DropdownMenuItem('مدیریت  پروفایل کاربر', () => this.navigateToUrl('/core/userProfile')),
		];
  }

  public messageTypeLinker: ForeignkeyLinker<MessageType>;

	public userProfileLinker: ForeignkeyLinker<UserProfile>;

  

}
