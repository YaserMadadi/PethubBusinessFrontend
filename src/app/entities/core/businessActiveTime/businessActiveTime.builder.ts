

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { BusinessActiveTime } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessActiveTimeBuilder extends ServiceBuilder<BusinessActiveTime> implements IServiceBuilder<BusinessActiveTime> {

  constructor() {
        super();
    }

  
  BuildInstance(): BusinessActiveTime;
  BuildInstance(id: number): BusinessActiveTime;
  BuildInstance(id: number, descriptor: string): BusinessActiveTime;
  BuildInstance(id: number = 0, descriptor: string = ''): BusinessActiveTime {
    return new BusinessActiveTime(id, descriptor);
  }

  BuildSeekInstance(): BusinessActiveTime {
    return BusinessActiveTimeBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): BusinessActiveTime {
    let businessActiveTime = new BusinessActiveTime();
    businessActiveTime.business = undefined;
		businessActiveTime.weekDay = undefined;
		businessActiveTime.from = undefined;
		businessActiveTime.to = undefined;
		businessActiveTime.isActive = undefined;
    return businessActiveTime;
  }
}