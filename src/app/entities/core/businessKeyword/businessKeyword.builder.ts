

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { BusinessKeyword } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessKeywordBuilder extends ServiceBuilder<BusinessKeyword> implements IServiceBuilder<BusinessKeyword> {

  constructor() {
        super();
    }

  
  BuildInstance(): BusinessKeyword;
  BuildInstance(id: number): BusinessKeyword;
  BuildInstance(id: number, descriptor: string): BusinessKeyword;
  BuildInstance(id: number = 0, descriptor: string = ''): BusinessKeyword {
    return new BusinessKeyword(id, descriptor);
  }

  BuildSeekInstance(): BusinessKeyword {
    return BusinessKeywordBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): BusinessKeyword {
    let businessKeyword = new BusinessKeyword();
    businessKeyword.business = undefined;
		businessKeyword.isActive = undefined;
    return businessKeyword;
  }
}