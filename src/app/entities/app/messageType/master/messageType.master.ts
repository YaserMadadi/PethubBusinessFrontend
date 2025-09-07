import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { MessageType, MessageTypeService } from '..';
import { MessageType_BusinessOwnerMessage_DetailUI } from '../detail/messageType-businessOwnerMessage.detail';
import { MessageType_UserMessage_DetailUI } from '../detail/messageType-userMessage.detail';



@Component({
  selector: 'app-messageType-master',
  templateUrl: './messageType.master.html',
  styleUrls: ['./messageType.master.scss'],
  providers: [
    MessageTypeService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //MessageTypeEditUI,        
    //MessageTypeDeleteUI,
    MessageType_BusinessOwnerMessage_DetailUI,
				MessageType_UserMessage_DetailUI
  ]
})
export class MessageTypeMasterUI extends MasterUI<MessageType> implements IMasterUI<MessageType> {

  constructor() {
    super(inject(MessageTypeService))
  }


}
