

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { UserProfile } from '.';


@Injectable({ providedIn: 'root' })
export class UserProfileBuilder extends ServiceBuilder<UserProfile> implements IServiceBuilder<UserProfile> {

  constructor() {
        super();
    }

  
  BuildInstance(): UserProfile;
  BuildInstance(id: number): UserProfile;
  BuildInstance(id: number, descriptor: string): UserProfile;
  BuildInstance(id: number = 0, descriptor: string = ''): UserProfile {
    return new UserProfile(id, descriptor);
  }

  BuildSeekInstance(): UserProfile {
    return UserProfileBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): UserProfile {
    let userProfile = new UserProfile();
    userProfile.gender = undefined;
		userProfile.phoneNumberIsVerified = undefined;
    return userProfile;
  }
}