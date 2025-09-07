

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { BusinessContact } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessContactBuilder extends ServiceBuilder<BusinessContact> implements IServiceBuilder<BusinessContact> {

  constructor() {
        super();
    }

  
  BuildInstance(): BusinessContact;
  BuildInstance(id: number): BusinessContact;
  BuildInstance(id: number, descriptor: string): BusinessContact;
  BuildInstance(id: number = 0, descriptor: string = ''): BusinessContact {
    return new BusinessContact(id, descriptor);
  }

  BuildSeekInstance(): BusinessContact {
    return BusinessContactBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): BusinessContact {
    let businessContact = new BusinessContact();
    businessContact.business = undefined;
		businessContact.contactType = undefined;
		businessContact.isVisible = undefined;
    return businessContact;
  }
}