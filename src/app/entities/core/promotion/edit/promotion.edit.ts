

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Promotion, PromotionService } from '..';
import { AdvertisementType } from '../../advertisementType';



@Component({
  selector: 'core-promotion-edit',
  templateUrl: './promotion.edit.html',
  styleUrls: ['./promotion.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class PromotionEditUI extends EditUI<Promotion> {
    
  constructor(public override service: PromotionService = inject(PromotionService )) {
    super(service); 
    this.advertisementTypeLinker = new ForeignkeyLinker<AdvertisementType>(this.service.advertisementTypeService, true);
  }

  @Input() 
  set advertisementTypeLocked(value: boolean) {
    this.advertisementTypeLinker.locked = value;
  }

  public advertisementTypeLinker: ForeignkeyLinker<AdvertisementType>;

}
