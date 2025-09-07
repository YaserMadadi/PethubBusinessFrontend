
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Industry, IndustryServiceCollection } from '../../industry';
import { Testimonial, TestimonialBuilder } from '../../testimonial';
import { TestimonialEditUI } from '../../testimonial/edit/testimonial.edit'
import { TestimonialDeleteUI } from '../../testimonial/delete/testimonial.delete'
import { Business, BusinessService } from '../../business';



@Component({
  selector: 'core-industry-testimonial-detail',
  templateUrl: './industry-testimonial.detail.html',
  styleUrls: ['./industry-testimonial.detail.scss'],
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
export class Industry_Testimonial_DetailUI extends DetailUI<Industry, Testimonial> {

  constructor(private serviceCollection: IndustryServiceCollection = inject(IndustryServiceCollection)) {
    super(serviceCollection.CollectionOfTestimonial.bind(serviceCollection), inject(TestimonialBuilder));
    this.currentInstance = new Testimonial();
  }

  @Input()
  public set industry(value: Industry) {
    this.masterInstance = { ...value };
    //this.currentInstance.industry = { ...value };
    this.sourceInstance.industry = { ...value };
  }

  public businessLinker: ForeignkeyLinker<Business> = new ForeignkeyLinker<Business>(inject(BusinessService), true);

}
