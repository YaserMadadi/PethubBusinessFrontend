

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Industry, IndustryService } from '..';
import { IndustryEditUI } from '../edit/industry.edit'
import { IndustryDeleteUI } from '../delete/industry.delete'
import { SubCategory } from '../../subCategory';
import { Business } from '../../business';
import { BusinessEditUI } from '../../business/edit/business.edit';
import { Testimonial } from '../../testimonial';
import { TestimonialEditUI } from '../../testimonial/edit/testimonial.edit';



@Component({
  selector: 'core-industry-index',
  templateUrl: './industry.hub.html',
  styleUrls: ['./industry.hub.scss'],
  providers: [IndustryService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    IndustryEditUI,
    IndustryDeleteUI,
    LookupComponent,
		BusinessEditUI,
		TestimonialEditUI,
  ]
})
export class IndustryHubUI extends HubUI<Industry> implements IHubUI<Industry> {

  constructor(public override service: IndustryService = inject(IndustryService)) {
    super(service);
    this.subCategoryLinker = new ForeignkeyLinker<SubCategory>(this.service.subCategoryService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  بیزینس', () => this.onAddBusiness()),
			new DropdownMenuItem('افزودن  Testimonial', () => this.onAddTestimonial()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  زیرگروه بیزینس', () => this.navigateToUrl('/core/subCategory')),
		];
  }

  public subCategoryLinker: ForeignkeyLinker<SubCategory>;

  
  @ViewChild('businessEditUI')
  public businessEditUI!: BusinessEditUI;

  onAddBusiness() {
    let business = new Business();
    business.industry = this.currentInstance;
    this.businessEditUI.Show(business);
  }


	
  @ViewChild('testimonialEditUI')
  public testimonialEditUI!: TestimonialEditUI;

  onAddTestimonial() {
    let testimonial = new Testimonial();
    testimonial.industry = this.currentInstance;
    this.testimonialEditUI.Show(testimonial);
  }


}
