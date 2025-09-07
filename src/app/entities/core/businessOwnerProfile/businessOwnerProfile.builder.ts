

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { BusinessOwnerProfile } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessOwnerProfileBuilder extends ServiceBuilder<BusinessOwnerProfile> implements IServiceBuilder<BusinessOwnerProfile> {

  constructor() {
        super();
    }

  
  BuildInstance(): BusinessOwnerProfile;
  BuildInstance(id: number): BusinessOwnerProfile;
  BuildInstance(id: number, descriptor: string): BusinessOwnerProfile;
  BuildInstance(id: number = 0, descriptor: string = ''): BusinessOwnerProfile {
    return new BusinessOwnerProfile(id, descriptor);
  }

  BuildSeekInstance(): BusinessOwnerProfile {
    return BusinessOwnerProfileBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): BusinessOwnerProfile {
    let businessOwnerProfile = new BusinessOwnerProfile();
    businessOwnerProfile.userCredential = undefined;
		businessOwnerProfile.gender = undefined;
		businessOwnerProfile.emailIsVerified = undefined;
		businessOwnerProfile.phoneNumberIsVerified = undefined;
		businessOwnerProfile.isActive = undefined;
    return businessOwnerProfile;
  }
}