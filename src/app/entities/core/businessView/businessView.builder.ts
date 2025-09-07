

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { BusinessView } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessViewBuilder extends ServiceBuilder<BusinessView> implements IServiceBuilder<BusinessView> {

  constructor() {
        super();
    }

  
  BuildInstance(): BusinessView;
  BuildInstance(id: number): BusinessView;
  BuildInstance(id: number, descriptor: string): BusinessView;
  BuildInstance(id: number = 0, descriptor: string = ''): BusinessView {
    return new BusinessView(id, descriptor);
  }

  BuildSeekInstance(): BusinessView {
    return BusinessViewBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): BusinessView {
    let businessView = new BusinessView();
    businessView.business = undefined;
		businessView.date = undefined;
		businessView.time = undefined;
    return businessView;
  }
}