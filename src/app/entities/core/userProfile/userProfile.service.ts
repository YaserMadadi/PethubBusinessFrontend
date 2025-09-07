

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { UserProfile, UserProfileBuilder } from '.';

import { GenderService } from '../gender';


@Injectable({ providedIn: 'root' })
export class UserProfileService extends Service<UserProfile> implements IService<UserProfile> {

  constructor(){
    super(UserProfile.Info, inject(UserProfileBuilder));
  }

  public genderService: GenderService = inject(GenderService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<UserProfile> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<UserProfile[]> {
    return super.RetrieveAll();
  }

  override Save(userProfile: UserProfile): Observable<UserProfile> {
    if (!UserProfile.Validate(userProfile)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(userProfile);
    }
    return super.Save(userProfile);
  }

  override SaveAttached(userProfile: UserProfile): Observable<UserProfile> {
    if (!UserProfile.Validate(userProfile)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(userProfile);
    }
    return super.SaveAttached(userProfile);
  }

  override SaveCollection(userProfileList: UserProfile[]): Observable<Result> {
    return super.SaveCollection(userProfileList);
  }

  override Delete(userProfile: UserProfile): Observable<boolean> {
    return super.Delete(userProfile);
  }

  override Seek(userProfile: UserProfile = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<UserProfile[]> {
    return super.Seek(userProfile); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(userProfile: UserProfile): Observable<UserProfile> {
    return super.SeekLast(userProfile);
  }

  override SeekByValue(value: string = ''): Observable<UserProfile[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
