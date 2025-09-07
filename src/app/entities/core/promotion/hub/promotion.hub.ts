

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Promotion, PromotionService } from '..';
import { PromotionEditUI } from '../edit/promotion.edit'
import { PromotionDeleteUI } from '../delete/promotion.delete'
import { AdvertisementType } from '../../advertisementType';
import { AdvertisementPlan } from '../../advertisementPlan';
import { AdvertisementPlanEditUI } from '../../advertisementPlan/edit/advertisementPlan.edit';



@Component({
  selector: 'core-promotion-index',
  templateUrl: './promotion.hub.html',
  styleUrls: ['./promotion.hub.scss'],
  providers: [PromotionService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    PromotionEditUI,
    PromotionDeleteUI,
    LookupComponent,
		AdvertisementPlanEditUI,
  ]
})
export class PromotionHubUI extends HubUI<Promotion> implements IHubUI<Promotion> {

  constructor(public override service: PromotionService = inject(PromotionService)) {
    super(service);
    this.advertisementTypeLinker = new ForeignkeyLinker<AdvertisementType>(this.service.advertisementTypeService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  پلن آگهی', () => this.onAddAdvertisementPlan()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  نوع آگهی', () => this.navigateToUrl('/core/advertisementType')),
		];
  }

  public advertisementTypeLinker: ForeignkeyLinker<AdvertisementType>;

  
  @ViewChild('advertisementPlanEditUI')
  public advertisementPlanEditUI!: AdvertisementPlanEditUI;

  onAddAdvertisementPlan() {
    let advertisementPlan = new AdvertisementPlan();
    advertisementPlan.promotion = this.currentInstance;
    this.advertisementPlanEditUI.Show(advertisementPlan);
  }


}
