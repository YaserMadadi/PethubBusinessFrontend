

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { BusinessOwnerMessage, BusinessOwnerMessageService } from '..';
import { BusinessOwnerProfile } from '../../businessOwnerProfile';
import { MessageType } from '../../../app/messageType';



@Component({
  selector: 'core-businessOwnerMessage-edit',
  templateUrl: './businessOwnerMessage.edit.html',
  styleUrls: ['./businessOwnerMessage.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class BusinessOwnerMessageEditUI extends EditUI<BusinessOwnerMessage> {
    
  constructor(public override service: BusinessOwnerMessageService = inject(BusinessOwnerMessageService )) {
    super(service); 
    this.businessOwnerProfileLinker = new ForeignkeyLinker<BusinessOwnerProfile>(this.service.businessOwnerProfileService, true);
		this.messageTypeLinker = new ForeignkeyLinker<MessageType>(this.service.messageTypeService, false);
  }

  @Input() 
  set businessOwnerProfileLocked(value: boolean) {
    this.businessOwnerProfileLinker.locked = value;
  }

	@Input() 
  set messageTypeLocked(value: boolean) {
    this.messageTypeLinker.locked = value;
  }

  public businessOwnerProfileLinker: ForeignkeyLinker<BusinessOwnerProfile>;

	public messageTypeLinker: ForeignkeyLinker<MessageType>;

}
