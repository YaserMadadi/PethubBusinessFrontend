
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { BusinessVerificationCode } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessVerificationCodeServiceCollection extends ServiceCollection<BusinessVerificationCode> implements IServiceCollection<BusinessVerificationCode> {

  constructor() {
    super(inject(API_Operation<BusinessVerificationCode>));
  }

  //#region CollectionMethods

	//#endregion
}
