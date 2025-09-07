

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { BusinessOwnerProfile, BusinessOwnerProfileBuilder } from '.';

import { GenderService } from '../gender';
import { UserCredentialService } from '../../app/userCredential';


@Injectable({ providedIn: 'root' })
export class BusinessOwnerProfileService extends Service<BusinessOwnerProfile> implements IService<BusinessOwnerProfile> {

  constructor(){
    super(BusinessOwnerProfile.Info, inject(BusinessOwnerProfileBuilder));
  }

  public genderService: GenderService = inject(GenderService);

	public userCredentialService: UserCredentialService = inject(UserCredentialService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<BusinessOwnerProfile> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<BusinessOwnerProfile[]> {
    return super.RetrieveAll();
  }

  override Save(businessOwnerProfile: BusinessOwnerProfile): Observable<BusinessOwnerProfile> {
    if (!BusinessOwnerProfile.Validate(businessOwnerProfile)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessOwnerProfile);
    }
    return super.Save(businessOwnerProfile);
  }

  override SaveAttached(businessOwnerProfile: BusinessOwnerProfile): Observable<BusinessOwnerProfile> {
    if (!BusinessOwnerProfile.Validate(businessOwnerProfile)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessOwnerProfile);
    }
    return super.SaveAttached(businessOwnerProfile);
  }

  override SaveCollection(businessOwnerProfileList: BusinessOwnerProfile[]): Observable<Result> {
    return super.SaveCollection(businessOwnerProfileList);
  }

  override Delete(businessOwnerProfile: BusinessOwnerProfile): Observable<boolean> {
    return super.Delete(businessOwnerProfile);
  }

  override Seek(businessOwnerProfile: BusinessOwnerProfile = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<BusinessOwnerProfile[]> {
    return super.Seek(businessOwnerProfile); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(businessOwnerProfile: BusinessOwnerProfile): Observable<BusinessOwnerProfile> {
    return super.SeekLast(businessOwnerProfile);
  }

  override SeekByValue(value: string = ''): Observable<BusinessOwnerProfile[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
