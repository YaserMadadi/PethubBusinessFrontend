

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Promotion } from '.';


@Injectable({ providedIn: 'root' })
export class PromotionBuilder extends ServiceBuilder<Promotion> implements IServiceBuilder<Promotion> {

  constructor() {
        super();
    }

  
  BuildInstance(): Promotion;
  BuildInstance(id: number): Promotion;
  BuildInstance(id: number, descriptor: string): Promotion;
  BuildInstance(id: number = 0, descriptor: string = ''): Promotion {
    return new Promotion(id, descriptor);
  }

  BuildSeekInstance(): Promotion {
    return PromotionBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Promotion {
    let promotion = new Promotion();
    promotion.advertisementType = undefined;
		promotion.from = undefined;
		promotion.to = undefined;
		promotion.isActive = undefined;
    return promotion;
  }
}