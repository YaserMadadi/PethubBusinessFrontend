
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { ResultMessage } from '.';


@Injectable({ providedIn: 'root' })
export class ResultMessageServiceCollection extends ServiceCollection<ResultMessage> implements IServiceCollection<ResultMessage> {

  constructor() {
    super(inject(API_Operation<ResultMessage>));
  }

  //#region CollectionMethods

	//#endregion
}
