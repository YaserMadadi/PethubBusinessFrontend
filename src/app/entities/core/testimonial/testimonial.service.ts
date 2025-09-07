

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Testimonial, TestimonialBuilder } from '.';

import { BusinessService } from '../business';
import { IndustryService } from '../industry';


@Injectable({ providedIn: 'root' })
export class TestimonialService extends Service<Testimonial> implements IService<Testimonial> {

  constructor(){
    super(Testimonial.Info, inject(TestimonialBuilder));
  }

  public businessService: BusinessService = inject(BusinessService);

	public industryService: IndustryService = inject(IndustryService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Testimonial> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Testimonial[]> {
    return super.RetrieveAll();
  }

  override Save(testimonial: Testimonial): Observable<Testimonial> {
    if (!Testimonial.Validate(testimonial)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(testimonial);
    }
    return super.Save(testimonial);
  }

  override SaveAttached(testimonial: Testimonial): Observable<Testimonial> {
    if (!Testimonial.Validate(testimonial)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(testimonial);
    }
    return super.SaveAttached(testimonial);
  }

  override SaveCollection(testimonialList: Testimonial[]): Observable<Result> {
    return super.SaveCollection(testimonialList);
  }

  override Delete(testimonial: Testimonial): Observable<boolean> {
    return super.Delete(testimonial);
  }

  override Seek(testimonial: Testimonial = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Testimonial[]> {
    return super.Seek(testimonial); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(testimonial: Testimonial): Observable<Testimonial> {
    return super.SeekLast(testimonial);
  }

  override SeekByValue(value: string = ''): Observable<Testimonial[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
