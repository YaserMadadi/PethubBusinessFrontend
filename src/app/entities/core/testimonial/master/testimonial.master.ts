import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Testimonial, TestimonialService } from '..';



@Component({
  selector: 'core-testimonial-master',
  templateUrl: './testimonial.master.html',
  styleUrls: ['./testimonial.master.scss'],
  providers: [
    TestimonialService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //TestimonialEditUI,        
    //TestimonialDeleteUI,
    // No Item...
  ]
})
export class TestimonialMasterUI extends MasterUI<Testimonial> implements IMasterUI<Testimonial> {

  constructor() {
    super(inject(TestimonialService))
  }


}
