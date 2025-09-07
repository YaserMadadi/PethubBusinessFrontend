
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Industry } from '.';
import { Business, BusinessBuilder } from '../business';
import { Testimonial, TestimonialBuilder } from '../testimonial';


@Injectable({ providedIn: 'root' })
export class IndustryServiceCollection extends ServiceCollection<Industry> implements IServiceCollection<Industry> {

  constructor() {
    super(inject(API_Operation<Industry>));
  }

  //#region CollectionMethods

  CollectionOfBusiness(industry_id: number, business: Business = BusinessBuilder.BuildSeekInstance()): Observable<Business[]> {
    return super.CollectionOf<Business>(new Industry(industry_id), business);
  }

  CollectionOfTestimonial(industry_id: number, testimonial: Testimonial = TestimonialBuilder.BuildSeekInstance()): Observable<Testimonial[]> {
    return super.CollectionOf<Testimonial>(new Industry(industry_id), testimonial);
  }

	//#endregion
}
