
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { VerificationType } from '.';
import { BusinessVerificationCode, BusinessVerificationCodeBuilder } from '../businessVerificationCode';


@Injectable({ providedIn: 'root' })
export class VerificationTypeServiceCollection extends ServiceCollection<VerificationType> implements IServiceCollection<VerificationType> {

  constructor() {
    super(inject(API_Operation<VerificationType>));
  }

  //#region CollectionMethods

  CollectionOfBusinessVerificationCode(verificationType_id: number, businessVerificationCode: BusinessVerificationCode = BusinessVerificationCodeBuilder.BuildSeekInstance()): Observable<BusinessVerificationCode[]> {
    return super.CollectionOf<BusinessVerificationCode>(new VerificationType(verificationType_id), businessVerificationCode);
  }

	//#endregion
}
