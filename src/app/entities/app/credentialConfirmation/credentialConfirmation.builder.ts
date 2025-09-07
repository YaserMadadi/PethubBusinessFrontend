

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { CredentialConfirmation } from '.';


@Injectable({ providedIn: 'root' })
export class CredentialConfirmationBuilder extends ServiceBuilder<CredentialConfirmation> implements IServiceBuilder<CredentialConfirmation> {

  constructor() {
        super();
    }

  
  BuildInstance(): CredentialConfirmation;
  BuildInstance(id: number): CredentialConfirmation;
  BuildInstance(id: number, descriptor: string): CredentialConfirmation;
  BuildInstance(id: number = 0, descriptor: string = ''): CredentialConfirmation {
    return new CredentialConfirmation(id, descriptor);
  }

  BuildSeekInstance(): CredentialConfirmation {
    return CredentialConfirmationBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): CredentialConfirmation {
    let credentialConfirmation = new CredentialConfirmation();
    credentialConfirmation.userCredential = undefined;
		credentialConfirmation.creationTime = undefined;
		credentialConfirmation.expireTime = undefined;
		credentialConfirmation.isDone = undefined;
    return credentialConfirmation;
  }
}