

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { BusinessBranch } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessBranchBuilder extends ServiceBuilder<BusinessBranch> implements IServiceBuilder<BusinessBranch> {

  constructor() {
        super();
    }

  
  BuildInstance(): BusinessBranch;
  BuildInstance(id: number): BusinessBranch;
  BuildInstance(id: number, descriptor: string): BusinessBranch;
  BuildInstance(id: number = 0, descriptor: string = ''): BusinessBranch {
    return new BusinessBranch(id, descriptor);
  }

  BuildSeekInstance(): BusinessBranch {
    return BusinessBranchBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): BusinessBranch {
    let businessBranch = new BusinessBranch();
    businessBranch.business = undefined;
		businessBranch.city = undefined;
    return businessBranch;
  }
}