

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { MessageType, MessageTypeService } from '..';
import { MessageTypeEditUI } from '../edit/messageType.edit'
import { MessageTypeDeleteUI } from '../delete/messageType.delete'
import { BusinessOwnerMessage } from '../../../core/businessOwnerMessage';
import { BusinessOwnerMessageEditUI } from '../../../core/businessOwnerMessage/edit/businessOwnerMessage.edit';
import { UserMessage } from '../../../core/userMessage';
import { UserMessageEditUI } from '../../../core/userMessage/edit/userMessage.edit';



@Component({
  selector: 'app-messageType-index',
  templateUrl: './messageType.hub.html',
  styleUrls: ['./messageType.hub.scss'],
  providers: [MessageTypeService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    MessageTypeEditUI,
    MessageTypeDeleteUI,
    BusinessOwnerMessageEditUI,
		UserMessageEditUI,
  ]
})
export class MessageTypeHubUI extends HubUI<MessageType> implements IHubUI<MessageType> {

  constructor(public override service: MessageTypeService = inject(MessageTypeService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  Business Owner Message', () => this.onAddBusinessOwnerMessage()),
			new DropdownMenuItem('افزودن  پیام', () => this.onAddUserMessage()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('businessOwnerMessageEditUI')
  public businessOwnerMessageEditUI!: BusinessOwnerMessageEditUI;

  onAddBusinessOwnerMessage() {
    let businessOwnerMessage = new BusinessOwnerMessage();
    businessOwnerMessage.messageType = this.currentInstance;
    this.businessOwnerMessageEditUI.Show(businessOwnerMessage);
  }


	
  @ViewChild('userMessageEditUI')
  public userMessageEditUI!: UserMessageEditUI;

  onAddUserMessage() {
    let userMessage = new UserMessage();
    userMessage.messageType = this.currentInstance;
    this.userMessageEditUI.Show(userMessage);
  }


}
