
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { HubMenu } from '.';


@Injectable({ providedIn: 'root' })
export class HubMenuServiceCollection extends ServiceCollection<HubMenu> implements IServiceCollection<HubMenu> {

  constructor() {
    super(inject(API_Operation<HubMenu>));
  }

  //#region CollectionMethods

	//#endregion
}
