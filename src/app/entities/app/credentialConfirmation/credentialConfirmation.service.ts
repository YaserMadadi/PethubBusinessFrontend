

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { CredentialConfirmation, CredentialConfirmationBuilder } from '.';

import { UserCredentialService } from '../userCredential';


@Injectable({ providedIn: 'root' })
export class CredentialConfirmationService extends Service<CredentialConfirmation> implements IService<CredentialConfirmation> {

  constructor(){
    super(CredentialConfirmation.Info, inject(CredentialConfirmationBuilder));
  }

  public userCredentialService: UserCredentialService = inject(UserCredentialService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<CredentialConfirmation> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<CredentialConfirmation[]> {
    return super.RetrieveAll();
  }

  override Save(credentialConfirmation: CredentialConfirmation): Observable<CredentialConfirmation> {
    if (!CredentialConfirmation.Validate(credentialConfirmation)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(credentialConfirmation);
    }
    return super.Save(credentialConfirmation);
  }

  override SaveAttached(credentialConfirmation: CredentialConfirmation): Observable<CredentialConfirmation> {
    if (!CredentialConfirmation.Validate(credentialConfirmation)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(credentialConfirmation);
    }
    return super.SaveAttached(credentialConfirmation);
  }

  override SaveCollection(credentialConfirmationList: CredentialConfirmation[]): Observable<Result> {
    return super.SaveCollection(credentialConfirmationList);
  }

  override Delete(credentialConfirmation: CredentialConfirmation): Observable<boolean> {
    return super.Delete(credentialConfirmation);
  }

  override Seek(credentialConfirmation: CredentialConfirmation = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<CredentialConfirmation[]> {
    return super.Seek(credentialConfirmation); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(credentialConfirmation: CredentialConfirmation): Observable<CredentialConfirmation> {
    return super.SeekLast(credentialConfirmation);
  }

  override SeekByValue(value: string = ''): Observable<CredentialConfirmation[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
