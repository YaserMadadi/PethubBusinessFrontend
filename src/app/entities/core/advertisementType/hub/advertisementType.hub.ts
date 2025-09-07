

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { AdvertisementType, AdvertisementTypeService } from '..';
import { AdvertisementTypeEditUI } from '../edit/advertisementType.edit'
import { AdvertisementTypeDeleteUI } from '../delete/advertisementType.delete'
import { Plan } from '../../plan';
import { PlanEditUI } from '../../plan/edit/plan.edit';
import { Promotion } from '../../promotion';
import { PromotionEditUI } from '../../promotion/edit/promotion.edit';



@Component({
  selector: 'core-advertisementType-index',
  templateUrl: './advertisementType.hub.html',
  styleUrls: ['./advertisementType.hub.scss'],
  providers: [AdvertisementTypeService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    AdvertisementTypeEditUI,
    AdvertisementTypeDeleteUI,
    PlanEditUI,
		PromotionEditUI,
  ]
})
export class AdvertisementTypeHubUI extends HubUI<AdvertisementType> implements IHubUI<AdvertisementType> {

  constructor(public override service: AdvertisementTypeService = inject(AdvertisementTypeService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  تعرفه درج آگهی', () => this.onAddPlan()),
			new DropdownMenuItem('افزودن  طرح تشویقی', () => this.onAddPromotion()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('planEditUI')
  public planEditUI!: PlanEditUI;

  onAddPlan() {
    let plan = new Plan();
    plan.advertisementType = this.currentInstance;
    this.planEditUI.Show(plan);
  }


	
  @ViewChild('promotionEditUI')
  public promotionEditUI!: PromotionEditUI;

  onAddPromotion() {
    let promotion = new Promotion();
    promotion.advertisementType = this.currentInstance;
    this.promotionEditUI.Show(promotion);
  }


}
