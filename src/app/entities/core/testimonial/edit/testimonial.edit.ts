

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Testimonial, TestimonialService } from '..';
import { Business } from '../../business';
import { Industry } from '../../industry';



@Component({
  selector: 'core-testimonial-edit',
  templateUrl: './testimonial.edit.html',
  styleUrls: ['./testimonial.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class TestimonialEditUI extends EditUI<Testimonial> {
    
  constructor(public override service: TestimonialService = inject(TestimonialService )) {
    super(service); 
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);
		this.industryLinker = new ForeignkeyLinker<Industry>(this.service.industryService, true);
  }

  @Input() 
  set businessLocked(value: boolean) {
    this.businessLinker.locked = value;
  }

	@Input() 
  set industryLocked(value: boolean) {
    this.industryLinker.locked = value;
  }

  public businessLinker: ForeignkeyLinker<Business>;

	public industryLinker: ForeignkeyLinker<Industry>;

}
