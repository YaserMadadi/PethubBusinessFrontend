

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { VerificationType } from '.';


@Injectable({ providedIn: 'root' })
export class VerificationTypeBuilder extends ServiceBuilder<VerificationType> implements IServiceBuilder<VerificationType> {

  constructor() {
        super();
    }

  
  BuildInstance(): VerificationType;
  BuildInstance(id: number): VerificationType;
  BuildInstance(id: number, descriptor: string): VerificationType;
  BuildInstance(id: number = 0, descriptor: string = ''): VerificationType {
    return new VerificationType(id, descriptor);
  }

  BuildSeekInstance(): VerificationType {
    return VerificationTypeBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): VerificationType {
    let verificationType = new VerificationType();
    
    return verificationType;
  }
}