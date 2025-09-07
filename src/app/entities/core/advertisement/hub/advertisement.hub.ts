

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Advertisement, AdvertisementService } from '..';
import { AdvertisementEditUI } from '../edit/advertisement.edit'
import { AdvertisementDeleteUI } from '../delete/advertisement.delete'
import { Business } from '../../business';
import { AdvertisementPlan } from '../../advertisementPlan';
import { AdvertisementPlanEditUI } from '../../advertisementPlan/edit/advertisementPlan.edit';
import { AdvertismentImage } from '../../advertismentImage';
import { AdvertismentImageEditUI } from '../../advertismentImage/edit/advertismentImage.edit';



@Component({
  selector: 'core-advertisement-index',
  templateUrl: './advertisement.hub.html',
  styleUrls: ['./advertisement.hub.scss'],
  providers: [AdvertisementService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    AdvertisementEditUI,
    AdvertisementDeleteUI,
    LookupComponent,
		AdvertisementPlanEditUI,
		AdvertismentImageEditUI,
  ]
})
export class AdvertisementHubUI extends HubUI<Advertisement> implements IHubUI<Advertisement> {

  constructor(public override service: AdvertisementService = inject(AdvertisementService)) {
    super(service);
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  پلن آگهی', () => this.onAddAdvertisementPlan()),
			new DropdownMenuItem('افزودن  Advertisment Image', () => this.onAddAdvertismentImage()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  بیزینس', () => this.navigateToUrl('/core/business')),
		];
  }

  public businessLinker: ForeignkeyLinker<Business>;

  
  @ViewChild('advertisementPlanEditUI')
  public advertisementPlanEditUI!: AdvertisementPlanEditUI;

  onAddAdvertisementPlan() {
    let advertisementPlan = new AdvertisementPlan();
    advertisementPlan.advertisement = this.currentInstance;
    this.advertisementPlanEditUI.Show(advertisementPlan);
  }


	
  @ViewChild('advertismentImageEditUI')
  public advertismentImageEditUI!: AdvertismentImageEditUI;

  onAddAdvertismentImage() {
    let advertismentImage = new AdvertismentImage();
    advertismentImage.advertisement = this.currentInstance;
    this.advertismentImageEditUI.Show(advertismentImage);
  }


}
