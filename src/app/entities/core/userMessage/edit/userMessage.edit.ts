

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { UserMessage, UserMessageService } from '..';
import { MessageType } from '../../../app/messageType';
import { UserProfile } from '../../userProfile';



@Component({
  selector: 'core-userMessage-edit',
  templateUrl: './userMessage.edit.html',
  styleUrls: ['./userMessage.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class UserMessageEditUI extends EditUI<UserMessage> {
    
  constructor(public override service: UserMessageService = inject(UserMessageService )) {
    super(service); 
    this.messageTypeLinker = new ForeignkeyLinker<MessageType>(this.service.messageTypeService, false);
		this.userProfileLinker = new ForeignkeyLinker<UserProfile>(this.service.userProfileService, true);
  }

  @Input() 
  set messageTypeLocked(value: boolean) {
    this.messageTypeLinker.locked = value;
  }

	@Input() 
  set userProfileLocked(value: boolean) {
    this.userProfileLinker.locked = value;
  }

  public messageTypeLinker: ForeignkeyLinker<MessageType>;

	public userProfileLinker: ForeignkeyLinker<UserProfile>;

}
