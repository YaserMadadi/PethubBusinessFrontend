

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Business, BusinessService } from '..';
import { BusinessEditUI } from '../edit/business.edit'
import { BusinessDeleteUI } from '../delete/business.delete'
import { BusinessOwnerProfile } from '../../businessOwnerProfile';
import { City } from '../../city';
import { Industry } from '../../industry';
import { Advertisement } from '../../advertisement';
import { AdvertisementEditUI } from '../../advertisement/edit/advertisement.edit';
import { BusinessActiveTime } from '../../businessActiveTime';
import { BusinessActiveTimeEditUI } from '../../businessActiveTime/edit/businessActiveTime.edit';
import { BusinessBranch } from '../../businessBranch';
import { BusinessBranchEditUI } from '../../businessBranch/edit/businessBranch.edit';
import { BusinessContact } from '../../businessContact';
import { BusinessContactEditUI } from '../../businessContact/edit/businessContact.edit';
import { BusinessImage } from '../../businessImage';
import { BusinessImageEditUI } from '../../businessImage/edit/businessImage.edit';
import { BusinessKeyword } from '../../businessKeyword';
import { BusinessKeywordEditUI } from '../../businessKeyword/edit/businessKeyword.edit';
import { BusinessReview } from '../../businessReview';
import { BusinessReviewEditUI } from '../../businessReview/edit/businessReview.edit';
import { BusinessView } from '../../businessView';
import { BusinessViewEditUI } from '../../businessView/edit/businessView.edit';
import { DailyViewReport } from '../../dailyViewReport';
import { DailyViewReportEditUI } from '../../dailyViewReport/edit/dailyViewReport.edit';
import { Testimonial } from '../../testimonial';
import { TestimonialEditUI } from '../../testimonial/edit/testimonial.edit';



@Component({
  selector: 'core-business-index',
  templateUrl: './business.hub.html',
  styleUrls: ['./business.hub.scss'],
  providers: [BusinessService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    BusinessEditUI,
    BusinessDeleteUI,
    LookupComponent,
		AdvertisementEditUI,
		BusinessActiveTimeEditUI,
		BusinessBranchEditUI,
		BusinessContactEditUI,
		BusinessImageEditUI,
		BusinessKeywordEditUI,
		BusinessReviewEditUI,
		BusinessViewEditUI,
		DailyViewReportEditUI,
		TestimonialEditUI,
  ]
})
export class BusinessHubUI extends HubUI<Business> implements IHubUI<Business> {

  constructor(public override service: BusinessService = inject(BusinessService)) {
    super(service);
    this.businessOwnerProfileLinker = new ForeignkeyLinker<BusinessOwnerProfile>(this.service.businessOwnerProfileService, true);
		this.cityLinker = new ForeignkeyLinker<City>(this.service.cityService, true);
		this.industryLinker = new ForeignkeyLinker<Industry>(this.service.industryService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  آگهی', () => this.onAddAdvertisement()),
			new DropdownMenuItem('افزودن  Business Active Time', () => this.onAddBusinessActiveTime()),
			new DropdownMenuItem('افزودن  شعب بیزینس', () => this.onAddBusinessBranch()),
			new DropdownMenuItem('افزودن  کانال ارتباطی بیزینس', () => this.onAddBusinessContact()),
			new DropdownMenuItem('افزودن  Business Image', () => this.onAddBusinessImage()),
			new DropdownMenuItem('افزودن  کلمات کلیدی بیزینس', () => this.onAddBusinessKeyword()),
			new DropdownMenuItem('افزودن  بازخورد بیزینس', () => this.onAddBusinessReview()),
			new DropdownMenuItem('افزودن  آمار بازدید', () => this.onAddBusinessView()),
			new DropdownMenuItem('افزودن  بازدید روزانه', () => this.onAddDailyViewReport()),
			new DropdownMenuItem('افزودن  Testimonial', () => this.onAddTestimonial()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  پروفایل صاحب بیزینس', () => this.navigateToUrl('/core/businessOwnerProfile')),
			new DropdownMenuItem('مدیریت  شهر', () => this.navigateToUrl('/core/city')),
			new DropdownMenuItem('مدیریت  صنعت', () => this.navigateToUrl('/core/industry')),
		];
  }

  public businessOwnerProfileLinker: ForeignkeyLinker<BusinessOwnerProfile>;

	public cityLinker: ForeignkeyLinker<City>;

	public industryLinker: ForeignkeyLinker<Industry>;

  
  @ViewChild('advertisementEditUI')
  public advertisementEditUI!: AdvertisementEditUI;

  onAddAdvertisement() {
    let advertisement = new Advertisement();
    advertisement.business = this.currentInstance;
    this.advertisementEditUI.Show(advertisement);
  }


	
  @ViewChild('businessActiveTimeEditUI')
  public businessActiveTimeEditUI!: BusinessActiveTimeEditUI;

  onAddBusinessActiveTime() {
    let businessActiveTime = new BusinessActiveTime();
    businessActiveTime.business = this.currentInstance;
    this.businessActiveTimeEditUI.Show(businessActiveTime);
  }


	
  @ViewChild('businessBranchEditUI')
  public businessBranchEditUI!: BusinessBranchEditUI;

  onAddBusinessBranch() {
    let businessBranch = new BusinessBranch();
    businessBranch.business = this.currentInstance;
    this.businessBranchEditUI.Show(businessBranch);
  }


	
  @ViewChild('businessContactEditUI')
  public businessContactEditUI!: BusinessContactEditUI;

  onAddBusinessContact() {
    let businessContact = new BusinessContact();
    businessContact.business = this.currentInstance;
    this.businessContactEditUI.Show(businessContact);
  }


	
  @ViewChild('businessImageEditUI')
  public businessImageEditUI!: BusinessImageEditUI;

  onAddBusinessImage() {
    let businessImage = new BusinessImage();
    businessImage.business = this.currentInstance;
    this.businessImageEditUI.Show(businessImage);
  }


	
  @ViewChild('businessKeywordEditUI')
  public businessKeywordEditUI!: BusinessKeywordEditUI;

  onAddBusinessKeyword() {
    let businessKeyword = new BusinessKeyword();
    businessKeyword.business = this.currentInstance;
    this.businessKeywordEditUI.Show(businessKeyword);
  }


	
  @ViewChild('businessReviewEditUI')
  public businessReviewEditUI!: BusinessReviewEditUI;

  onAddBusinessReview() {
    let businessReview = new BusinessReview();
    businessReview.business = this.currentInstance;
    this.businessReviewEditUI.Show(businessReview);
  }


	
  @ViewChild('businessViewEditUI')
  public businessViewEditUI!: BusinessViewEditUI;

  onAddBusinessView() {
    let businessView = new BusinessView();
    businessView.business = this.currentInstance;
    this.businessViewEditUI.Show(businessView);
  }


	
  @ViewChild('dailyViewReportEditUI')
  public dailyViewReportEditUI!: DailyViewReportEditUI;

  onAddDailyViewReport() {
    let dailyViewReport = new DailyViewReport();
    dailyViewReport.business = this.currentInstance;
    this.dailyViewReportEditUI.Show(dailyViewReport);
  }


	
  @ViewChild('testimonialEditUI')
  public testimonialEditUI!: TestimonialEditUI;

  onAddTestimonial() {
    let testimonial = new Testimonial();
    testimonial.business = this.currentInstance;
    this.testimonialEditUI.Show(testimonial);
  }


}
