

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { BusinessVerificationCode, BusinessVerificationCodeBuilder } from '.';

import { BusinessOwnerProfileService } from '../businessOwnerProfile';
import { VerificationTypeService } from '../verificationType';


@Injectable({ providedIn: 'root' })
export class BusinessVerificationCodeService extends Service<BusinessVerificationCode> implements IService<BusinessVerificationCode> {

  constructor(){
    super(BusinessVerificationCode.Info, inject(BusinessVerificationCodeBuilder));
  }

  public businessOwnerProfileService: BusinessOwnerProfileService = inject(BusinessOwnerProfileService);

	public verificationTypeService: VerificationTypeService = inject(VerificationTypeService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<BusinessVerificationCode> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<BusinessVerificationCode[]> {
    return super.RetrieveAll();
  }

  override Save(businessVerificationCode: BusinessVerificationCode): Observable<BusinessVerificationCode> {
    if (!BusinessVerificationCode.Validate(businessVerificationCode)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessVerificationCode);
    }
    return super.Save(businessVerificationCode);
  }

  override SaveAttached(businessVerificationCode: BusinessVerificationCode): Observable<BusinessVerificationCode> {
    if (!BusinessVerificationCode.Validate(businessVerificationCode)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessVerificationCode);
    }
    return super.SaveAttached(businessVerificationCode);
  }

  override SaveCollection(businessVerificationCodeList: BusinessVerificationCode[]): Observable<Result> {
    return super.SaveCollection(businessVerificationCodeList);
  }

  override Delete(businessVerificationCode: BusinessVerificationCode): Observable<boolean> {
    return super.Delete(businessVerificationCode);
  }

  override Seek(businessVerificationCode: BusinessVerificationCode = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<BusinessVerificationCode[]> {
    return super.Seek(businessVerificationCode); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(businessVerificationCode: BusinessVerificationCode): Observable<BusinessVerificationCode> {
    return super.SeekLast(businessVerificationCode);
  }

  override SeekByValue(value: string = ''): Observable<BusinessVerificationCode[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
