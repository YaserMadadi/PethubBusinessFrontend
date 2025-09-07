

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { Testimonial, TestimonialService } from '..';


@Component({
  selector: 'core-testimonial-delete',
  templateUrl: './testimonial.delete.html',
  styleUrls: ['./testimonial.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class TestimonialDeleteUI extends DeleteUI<Testimonial> implements IDeleteUI<Testimonial> {

  constructor() {
    super(inject(TestimonialService));
  }

}
