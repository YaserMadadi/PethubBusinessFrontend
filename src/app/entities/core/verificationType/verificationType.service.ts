

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { VerificationType, VerificationTypeBuilder } from '.';



@Injectable({ providedIn: 'root' })
export class VerificationTypeService extends Service<VerificationType> implements IService<VerificationType> {

  constructor(){
    super(VerificationType.Info, inject(VerificationTypeBuilder));
  }

  

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<VerificationType> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<VerificationType[]> {
    return super.RetrieveAll();
  }

  override Save(verificationType: VerificationType): Observable<VerificationType> {
    if (!VerificationType.Validate(verificationType)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(verificationType);
    }
    return super.Save(verificationType);
  }

  override SaveAttached(verificationType: VerificationType): Observable<VerificationType> {
    if (!VerificationType.Validate(verificationType)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(verificationType);
    }
    return super.SaveAttached(verificationType);
  }

  override SaveCollection(verificationTypeList: VerificationType[]): Observable<Result> {
    return super.SaveCollection(verificationTypeList);
  }

  override Delete(verificationType: VerificationType): Observable<boolean> {
    return super.Delete(verificationType);
  }

  override Seek(verificationType: VerificationType = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<VerificationType[]> {
    return super.Seek(verificationType); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(verificationType: VerificationType): Observable<VerificationType> {
    return super.SeekLast(verificationType);
  }

  override SeekByValue(value: string = ''): Observable<VerificationType[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
