
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { MessageType } from '.';
import { BusinessOwnerMessage, BusinessOwnerMessageBuilder } from '../../core/businessOwnerMessage';
import { UserMessage, UserMessageBuilder } from '../../core/userMessage';


@Injectable({ providedIn: 'root' })
export class MessageTypeServiceCollection extends ServiceCollection<MessageType> implements IServiceCollection<MessageType> {

  constructor() {
    super(inject(API_Operation<MessageType>));
  }

  //#region CollectionMethods

  CollectionOfBusinessOwnerMessage(messageType_id: number, businessOwnerMessage: BusinessOwnerMessage = BusinessOwnerMessageBuilder.BuildSeekInstance()): Observable<BusinessOwnerMessage[]> {
    return super.CollectionOf<BusinessOwnerMessage>(new MessageType(messageType_id), businessOwnerMessage);
  }

  CollectionOfUserMessage(messageType_id: number, userMessage: UserMessage = UserMessageBuilder.BuildSeekInstance()): Observable<UserMessage[]> {
    return super.CollectionOf<UserMessage>(new MessageType(messageType_id), userMessage);
  }

	//#endregion
}
