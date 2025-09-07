

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { BusinessOwnerMessage } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessOwnerMessageBuilder extends ServiceBuilder<BusinessOwnerMessage> implements IServiceBuilder<BusinessOwnerMessage> {

  constructor() {
        super();
    }

  
  BuildInstance(): BusinessOwnerMessage;
  BuildInstance(id: number): BusinessOwnerMessage;
  BuildInstance(id: number, descriptor: string): BusinessOwnerMessage;
  BuildInstance(id: number = 0, descriptor: string = ''): BusinessOwnerMessage {
    return new BusinessOwnerMessage(id, descriptor);
  }

  BuildSeekInstance(): BusinessOwnerMessage {
    return BusinessOwnerMessageBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): BusinessOwnerMessage {
    let businessOwnerMessage = new BusinessOwnerMessage();
    businessOwnerMessage.businessOwnerProfile = undefined;
		businessOwnerMessage.messageType = undefined;
		businessOwnerMessage.sendDate = undefined;
		businessOwnerMessage.viewDate = undefined;
    return businessOwnerMessage;
  }
}