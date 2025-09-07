
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { MessageType, MessageTypeServiceCollection } from '../../../app/messageType';
import { UserMessage, UserMessageBuilder } from '../../../core/userMessage';
import { UserMessageEditUI } from '../../../core/userMessage/edit/userMessage.edit'
import { UserMessageDeleteUI } from '../../../core/userMessage/delete/userMessage.delete'
import { UserProfile, UserProfileService } from '../../../core/userProfile';



@Component({
  selector: 'app-messageType-userMessage-detail',
  templateUrl: './messageType-userMessage.detail.html',
  styleUrls: ['./messageType-userMessage.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    UserMessageEditUI,        
    UserMessageDeleteUI,
  ]
}) 
export class MessageType_UserMessage_DetailUI extends DetailUI<MessageType, UserMessage> {

  constructor(private serviceCollection: MessageTypeServiceCollection = inject(MessageTypeServiceCollection)) {
    super(serviceCollection.CollectionOfUserMessage.bind(serviceCollection), inject(UserMessageBuilder));
    this.currentInstance = new UserMessage();
  }

  @Input()
  public set messageType(value: MessageType) {
    this.masterInstance = { ...value };
    //this.currentInstance.messageType = { ...value };
    this.sourceInstance.messageType = { ...value };
  }

  public userProfileLinker: ForeignkeyLinker<UserProfile> = new ForeignkeyLinker<UserProfile>(inject(UserProfileService), true);

}
