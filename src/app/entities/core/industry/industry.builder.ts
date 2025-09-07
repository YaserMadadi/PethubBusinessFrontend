

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Industry } from '.';


@Injectable({ providedIn: 'root' })
export class IndustryBuilder extends ServiceBuilder<Industry> implements IServiceBuilder<Industry> {

  constructor() {
        super();
    }

  
  BuildInstance(): Industry;
  BuildInstance(id: number): Industry;
  BuildInstance(id: number, descriptor: string): Industry;
  BuildInstance(id: number = 0, descriptor: string = ''): Industry {
    return new Industry(id, descriptor);
  }

  BuildSeekInstance(): Industry {
    return IndustryBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Industry {
    let industry = new Industry();
    industry.subCategory = undefined;
		industry.isActive = undefined;
    return industry;
  }
}