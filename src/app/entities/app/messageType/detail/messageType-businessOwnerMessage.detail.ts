
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { MessageType, MessageTypeServiceCollection } from '../../../app/messageType';
import { BusinessOwnerMessage, BusinessOwnerMessageBuilder } from '../../../core/businessOwnerMessage';
import { BusinessOwnerMessageEditUI } from '../../../core/businessOwnerMessage/edit/businessOwnerMessage.edit'
import { BusinessOwnerMessageDeleteUI } from '../../../core/businessOwnerMessage/delete/businessOwnerMessage.delete'
import { BusinessOwnerProfile, BusinessOwnerProfileService } from '../../../core/businessOwnerProfile';



@Component({
  selector: 'app-messageType-businessOwnerMessage-detail',
  templateUrl: './messageType-businessOwnerMessage.detail.html',
  styleUrls: ['./messageType-businessOwnerMessage.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    BusinessOwnerMessageEditUI,        
    BusinessOwnerMessageDeleteUI,
  ]
}) 
export class MessageType_BusinessOwnerMessage_DetailUI extends DetailUI<MessageType, BusinessOwnerMessage> {

  constructor(private serviceCollection: MessageTypeServiceCollection = inject(MessageTypeServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessOwnerMessage.bind(serviceCollection), inject(BusinessOwnerMessageBuilder));
    this.currentInstance = new BusinessOwnerMessage();
  }

  @Input()
  public set messageType(value: MessageType) {
    this.masterInstance = { ...value };
    //this.currentInstance.messageType = { ...value };
    this.sourceInstance.messageType = { ...value };
  }

  public businessOwnerProfileLinker: ForeignkeyLinker<BusinessOwnerProfile> = new ForeignkeyLinker<BusinessOwnerProfile>(inject(BusinessOwnerProfileService), true);

}
