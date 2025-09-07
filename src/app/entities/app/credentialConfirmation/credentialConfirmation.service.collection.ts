
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { CredentialConfirmation } from '.';


@Injectable({ providedIn: 'root' })
export class CredentialConfirmationServiceCollection extends ServiceCollection<CredentialConfirmation> implements IServiceCollection<CredentialConfirmation> {

  constructor() {
    super(inject(API_Operation<CredentialConfirmation>));
  }

  //#region CollectionMethods

	//#endregion
}
