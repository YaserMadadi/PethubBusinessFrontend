

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { UserCredential, UserCredentialBuilder } from '.';



@Injectable({ providedIn: 'root' })
export class UserCredentialService extends Service<UserCredential> implements IService<UserCredential> {

  constructor(){
    super(UserCredential.Info, inject(UserCredentialBuilder));
  }

  

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<UserCredential> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<UserCredential[]> {
    return super.RetrieveAll();
  }

  override Save(userCredential: UserCredential): Observable<UserCredential> {
    if (!UserCredential.Validate(userCredential)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(userCredential);
    }
    return super.Save(userCredential);
  }

  override SaveAttached(userCredential: UserCredential): Observable<UserCredential> {
    if (!UserCredential.Validate(userCredential)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(userCredential);
    }
    return super.SaveAttached(userCredential);
  }

  override SaveCollection(userCredentialList: UserCredential[]): Observable<Result> {
    return super.SaveCollection(userCredentialList);
  }

  override Delete(userCredential: UserCredential): Observable<boolean> {
    return super.Delete(userCredential);
  }

  override Seek(userCredential: UserCredential = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<UserCredential[]> {
    return super.Seek(userCredential); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(userCredential: UserCredential): Observable<UserCredential> {
    return super.SeekLast(userCredential);
  }

  override SeekByValue(value: string = ''): Observable<UserCredential[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
