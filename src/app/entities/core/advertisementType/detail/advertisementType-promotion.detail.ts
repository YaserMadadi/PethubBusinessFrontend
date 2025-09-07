
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { AdvertisementType, AdvertisementTypeServiceCollection } from '../../advertisementType';
import { Promotion, PromotionBuilder } from '../../promotion';
import { PromotionEditUI } from '../../promotion/edit/promotion.edit'
import { PromotionDeleteUI } from '../../promotion/delete/promotion.delete'



@Component({
  selector: 'core-advertisementType-promotion-detail',
  templateUrl: './advertisementType-promotion.detail.html',
  styleUrls: ['./advertisementType-promotion.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    PromotionEditUI,        
    PromotionDeleteUI,
  ]
}) 
export class AdvertisementType_Promotion_DetailUI extends DetailUI<AdvertisementType, Promotion> {

  constructor(private serviceCollection: AdvertisementTypeServiceCollection = inject(AdvertisementTypeServiceCollection)) {
    super(serviceCollection.CollectionOfPromotion.bind(serviceCollection), inject(PromotionBuilder));
    this.currentInstance = new Promotion();
  }

  @Input()
  public set advertisementType(value: AdvertisementType) {
    this.masterInstance = { ...value };
    //this.currentInstance.advertisementType = { ...value };
    this.sourceInstance.advertisementType = { ...value };
  }

  

}
