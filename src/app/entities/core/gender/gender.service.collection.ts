
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Gender } from '.';
import { BusinessOwnerProfile, BusinessOwnerProfileBuilder } from '../businessOwnerProfile';
import { Staff, StaffBuilder } from '../staff';
import { UserProfile, UserProfileBuilder } from '../userProfile';


@Injectable({ providedIn: 'root' })
export class GenderServiceCollection extends ServiceCollection<Gender> implements IServiceCollection<Gender> {

  constructor() {
    super(inject(API_Operation<Gender>));
  }

  //#region CollectionMethods

  CollectionOfBusinessOwnerProfile(gender_id: number, businessOwnerProfile: BusinessOwnerProfile = BusinessOwnerProfileBuilder.BuildSeekInstance()): Observable<BusinessOwnerProfile[]> {
    return super.CollectionOf<BusinessOwnerProfile>(new Gender(gender_id), businessOwnerProfile);
  }

  CollectionOfStaff(gender_id: number, staff: Staff = StaffBuilder.BuildSeekInstance()): Observable<Staff[]> {
    return super.CollectionOf<Staff>(new Gender(gender_id), staff);
  }

  CollectionOfUserProfile(gender_id: number, userProfile: UserProfile = UserProfileBuilder.BuildSeekInstance()): Observable<UserProfile[]> {
    return super.CollectionOf<UserProfile>(new Gender(gender_id), userProfile);
  }

	//#endregion
}
