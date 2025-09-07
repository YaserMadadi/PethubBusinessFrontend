
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { UserCredential } from '.';
import { CredentialConfirmation, CredentialConfirmationBuilder } from '../credentialConfirmation';
import { BusinessOwnerProfile, BusinessOwnerProfileBuilder } from '../../core/businessOwnerProfile';
import { Staff, StaffBuilder } from '../../core/staff';


@Injectable({ providedIn: 'root' })
export class UserCredentialServiceCollection extends ServiceCollection<UserCredential> implements IServiceCollection<UserCredential> {

  constructor() {
    super(inject(API_Operation<UserCredential>));
  }

  //#region CollectionMethods

  CollectionOfCredentialConfirmation(userCredential_id: number, credentialConfirmation: CredentialConfirmation = CredentialConfirmationBuilder.BuildSeekInstance()): Observable<CredentialConfirmation[]> {
    return super.CollectionOf<CredentialConfirmation>(new UserCredential(userCredential_id), credentialConfirmation);
  }

  CollectionOfBusinessOwnerProfile(userCredential_id: number, businessOwnerProfile: BusinessOwnerProfile = BusinessOwnerProfileBuilder.BuildSeekInstance()): Observable<BusinessOwnerProfile[]> {
    return super.CollectionOf<BusinessOwnerProfile>(new UserCredential(userCredential_id), businessOwnerProfile);
  }

  CollectionOfStaff(userCredential_id: number, staff: Staff = StaffBuilder.BuildSeekInstance()): Observable<Staff[]> {
    return super.CollectionOf<Staff>(new UserCredential(userCredential_id), staff);
  }

	//#endregion
}
