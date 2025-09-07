
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { UserMessage } from '.';


@Injectable({ providedIn: 'root' })
export class UserMessageServiceCollection extends ServiceCollection<UserMessage> implements IServiceCollection<UserMessage> {

  constructor() {
    super(inject(API_Operation<UserMessage>));
  }

  //#region CollectionMethods

	//#endregion
}
