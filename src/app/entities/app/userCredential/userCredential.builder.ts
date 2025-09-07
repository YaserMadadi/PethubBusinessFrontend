

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { UserCredential } from '.';


@Injectable({ providedIn: 'root' })
export class UserCredentialBuilder extends ServiceBuilder<UserCredential> implements IServiceBuilder<UserCredential> {

  constructor() {
        super();
    }

  
  BuildInstance(): UserCredential;
  BuildInstance(id: number): UserCredential;
  BuildInstance(id: number, descriptor: string): UserCredential;
  BuildInstance(id: number = 0, descriptor: string = ''): UserCredential {
    return new UserCredential(id, descriptor);
  }

  BuildSeekInstance(): UserCredential {
    return UserCredentialBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): UserCredential {
    let userCredential = new UserCredential();
    userCredential.isVerified = undefined;
		userCredential.isActive = undefined;
    return userCredential;
  }
}