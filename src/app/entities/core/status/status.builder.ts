

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Status } from '.';


@Injectable({ providedIn: 'root' })
export class StatusBuilder extends ServiceBuilder<Status> implements IServiceBuilder<Status> {

  constructor() {
        super();
    }

  
  BuildInstance(): Status;
  BuildInstance(id: number): Status;
  BuildInstance(id: number, descriptor: string): Status;
  BuildInstance(id: number = 0, descriptor: string = ''): Status {
    return new Status(id, descriptor);
  }

  BuildSeekInstance(): Status {
    return StatusBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Status {
    let status = new Status();
    
    return status;
  }
}