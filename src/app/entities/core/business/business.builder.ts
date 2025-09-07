

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Business } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessBuilder extends ServiceBuilder<Business> implements IServiceBuilder<Business> {

  constructor() {
        super();
    }

  
  BuildInstance(): Business;
  BuildInstance(id: number): Business;
  BuildInstance(id: number, descriptor: string): Business;
  BuildInstance(id: number = 0, descriptor: string = ''): Business {
    return new Business(id, descriptor);
  }

  BuildSeekInstance(): Business {
    return BusinessBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Business {
    let business = new Business();
    business.businessOwnerProfile = undefined;
		business.industry = undefined;
		business.city = undefined;
    return business;
  }
}