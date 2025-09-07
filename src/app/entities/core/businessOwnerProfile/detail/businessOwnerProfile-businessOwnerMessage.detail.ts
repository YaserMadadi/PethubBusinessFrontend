
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { BusinessOwnerProfile, BusinessOwnerProfileServiceCollection } from '../../businessOwnerProfile';
import { BusinessOwnerMessage, BusinessOwnerMessageBuilder } from '../../businessOwnerMessage';
import { BusinessOwnerMessageEditUI } from '../../businessOwnerMessage/edit/businessOwnerMessage.edit'
import { BusinessOwnerMessageDeleteUI } from '../../businessOwnerMessage/delete/businessOwnerMessage.delete'
import { MessageType, MessageTypeService } from '../../../app/messageType';



@Component({
  selector: 'core-businessOwnerProfile-businessOwnerMessage-detail',
  templateUrl: './businessOwnerProfile-businessOwnerMessage.detail.html',
  styleUrls: ['./businessOwnerProfile-businessOwnerMessage.detail.scss'],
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
export class BusinessOwnerProfile_BusinessOwnerMessage_DetailUI extends DetailUI<BusinessOwnerProfile, BusinessOwnerMessage> {

  constructor(private serviceCollection: BusinessOwnerProfileServiceCollection = inject(BusinessOwnerProfileServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessOwnerMessage.bind(serviceCollection), inject(BusinessOwnerMessageBuilder));
    this.currentInstance = new BusinessOwnerMessage();
  }

  @Input()
  public set businessOwnerProfile(value: BusinessOwnerProfile) {
    this.masterInstance = { ...value };
    //this.currentInstance.businessOwnerProfile = { ...value };
    this.sourceInstance.businessOwnerProfile = { ...value };
  }

  public messageTypeLinker: ForeignkeyLinker<MessageType> = new ForeignkeyLinker<MessageType>(inject(MessageTypeService), false);

}
