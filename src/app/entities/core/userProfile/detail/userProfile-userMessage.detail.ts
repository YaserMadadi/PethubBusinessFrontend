
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { UserProfile, UserProfileServiceCollection } from '../../userProfile';
import { UserMessage, UserMessageBuilder } from '../../userMessage';
import { UserMessageEditUI } from '../../userMessage/edit/userMessage.edit'
import { UserMessageDeleteUI } from '../../userMessage/delete/userMessage.delete'
import { MessageType, MessageTypeService } from '../../../app/messageType';



@Component({
  selector: 'core-userProfile-userMessage-detail',
  templateUrl: './userProfile-userMessage.detail.html',
  styleUrls: ['./userProfile-userMessage.detail.scss'],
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
export class UserProfile_UserMessage_DetailUI extends DetailUI<UserProfile, UserMessage> {

  constructor(private serviceCollection: UserProfileServiceCollection = inject(UserProfileServiceCollection)) {
    super(serviceCollection.CollectionOfUserMessage.bind(serviceCollection), inject(UserMessageBuilder));
    this.currentInstance = new UserMessage();
  }

  @Input()
  public set userProfile(value: UserProfile) {
    this.masterInstance = { ...value };
    //this.currentInstance.userProfile = { ...value };
    this.sourceInstance.userProfile = { ...value };
  }

  public messageTypeLinker: ForeignkeyLinker<MessageType> = new ForeignkeyLinker<MessageType>(inject(MessageTypeService), false);

}
