

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Testimonial, TestimonialService } from '..';
import { TestimonialEditUI } from '../edit/testimonial.edit'
import { TestimonialDeleteUI } from '../delete/testimonial.delete'
import { Business } from '../../business';
import { Industry } from '../../industry';



@Component({
  selector: 'core-testimonial-index',
  templateUrl: './testimonial.hub.html',
  styleUrls: ['./testimonial.hub.scss'],
  providers: [TestimonialService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    TestimonialEditUI,
    TestimonialDeleteUI,
    LookupComponent,
  ]
})
export class TestimonialHubUI extends HubUI<Testimonial> implements IHubUI<Testimonial> {

  constructor(public override service: TestimonialService = inject(TestimonialService)) {
    super(service);
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);
		this.industryLinker = new ForeignkeyLinker<Industry>(this.service.industryService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  بیزینس', () => this.navigateToUrl('/core/business')),
			new DropdownMenuItem('مدیریت  صنعت', () => this.navigateToUrl('/core/industry')),
		];
  }

  public businessLinker: ForeignkeyLinker<Business>;

	public industryLinker: ForeignkeyLinker<Industry>;

  

}
