

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { BusinessVerificationCode } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessVerificationCodeBuilder extends ServiceBuilder<BusinessVerificationCode> implements IServiceBuilder<BusinessVerificationCode> {

  constructor() {
        super();
    }

  
  BuildInstance(): BusinessVerificationCode;
  BuildInstance(id: number): BusinessVerificationCode;
  BuildInstance(id: number, descriptor: string): BusinessVerificationCode;
  BuildInstance(id: number = 0, descriptor: string = ''): BusinessVerificationCode {
    return new BusinessVerificationCode(id, descriptor);
  }

  BuildSeekInstance(): BusinessVerificationCode {
    return BusinessVerificationCodeBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): BusinessVerificationCode {
    let businessVerificationCode = new BusinessVerificationCode();
    businessVerificationCode.businessOwnerProfile = undefined;
		businessVerificationCode.verificationType = undefined;
		businessVerificationCode.generateTime = undefined;
		businessVerificationCode.expireTime = undefined;
    return businessVerificationCode;
  }
}