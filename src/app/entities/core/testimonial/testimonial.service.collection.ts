
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Testimonial } from '.';


@Injectable({ providedIn: 'root' })
export class TestimonialServiceCollection extends ServiceCollection<Testimonial> implements IServiceCollection<Testimonial> {

  constructor() {
    super(inject(API_Operation<Testimonial>));
  }

  //#region CollectionMethods

	//#endregion
}
