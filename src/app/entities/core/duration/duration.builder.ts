

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Duration } from '.';


@Injectable({ providedIn: 'root' })
export class DurationBuilder extends ServiceBuilder<Duration> implements IServiceBuilder<Duration> {

  constructor() {
        super();
    }

  
  BuildInstance(): Duration;
  BuildInstance(id: number): Duration;
  BuildInstance(id: number, descriptor: string): Duration;
  BuildInstance(id: number = 0, descriptor: string = ''): Duration {
    return new Duration(id, descriptor);
  }

  BuildSeekInstance(): Duration {
    return DurationBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Duration {
    let duration = new Duration();
    duration.isActive = undefined;
    return duration;
  }
}