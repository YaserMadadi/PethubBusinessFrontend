
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Business, BusinessServiceCollection } from '../../business';
import { Testimonial, TestimonialBuilder } from '../../testimonial';
import { TestimonialEditUI } from '../../testimonial/edit/testimonial.edit'
import { TestimonialDeleteUI } from '../../testimonial/delete/testimonial.delete'
import { Industry, IndustryService } from '../../industry';



@Component({
  selector: 'core-business-testimonial-detail',
  templateUrl: './business-testimonial.detail.html',
  styleUrls: ['./business-testimonial.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    TestimonialEditUI,        
    TestimonialDeleteUI,
  ]
}) 
export class Business_Testimonial_DetailUI extends DetailUI<Business, Testimonial> {

  constructor(private serviceCollection: BusinessServiceCollection = inject(BusinessServiceCollection)) {
    super(serviceCollection.CollectionOfTestimonial.bind(serviceCollection), inject(TestimonialBuilder));
    this.currentInstance = new Testimonial();
  }

  @Input()
  public set business(value: Business) {
    this.masterInstance = { ...value };
    //this.currentInstance.business = { ...value };
    this.sourceInstance.business = { ...value };
  }

  public industryLinker: ForeignkeyLinker<Industry> = new ForeignkeyLinker<Industry>(inject(IndustryService), true);

}
