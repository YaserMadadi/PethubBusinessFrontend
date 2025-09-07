
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { MessageType } from '.';
import { ResultMessage, ResultMessageBuilder } from '../resultMessage';


@Injectable({ providedIn: 'root' })
export class MessageTypeServiceCollection extends ServiceCollection<MessageType> implements IServiceCollection<MessageType> {

  constructor() {
    super(inject(API_Operation<MessageType>));
  }

  //#region CollectionMethods

  CollectionOfResultMessage(messageType_id: number, resultMessage: ResultMessage = ResultMessageBuilder.BuildSeekInstance()): Observable<ResultMessage[]> {
    return super.CollectionOf<ResultMessage>(new MessageType(messageType_id), resultMessage);
  }

	//#endregion
}
