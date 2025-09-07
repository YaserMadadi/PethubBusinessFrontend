

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Placement } from '.';


@Injectable({ providedIn: 'root' })
export class PlacementBuilder extends ServiceBuilder<Placement> implements IServiceBuilder<Placement> {

  constructor() {
        super();
    }

  
  BuildInstance(): Placement;
  BuildInstance(id: number): Placement;
  BuildInstance(id: number, descriptor: string): Placement;
  BuildInstance(id: number = 0, descriptor: string = ''): Placement {
    return new Placement(id, descriptor);
  }

  BuildSeekInstance(): Placement {
    return PlacementBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Placement {
    let placement = new Placement();
    
    return placement;
  }
}