

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Testimonial } from '.';


@Injectable({ providedIn: 'root' })
export class TestimonialBuilder extends ServiceBuilder<Testimonial> implements IServiceBuilder<Testimonial> {

  constructor() {
        super();
    }

  
  BuildInstance(): Testimonial;
  BuildInstance(id: number): Testimonial;
  BuildInstance(id: number, descriptor: string): Testimonial;
  BuildInstance(id: number = 0, descriptor: string = ''): Testimonial {
    return new Testimonial(id, descriptor);
  }

  BuildSeekInstance(): Testimonial {
    return TestimonialBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Testimonial {
    let testimonial = new Testimonial();
    testimonial.business = undefined;
		testimonial.industry = undefined;
		testimonial.isConfirmed = undefined;
    return testimonial;
  }
}