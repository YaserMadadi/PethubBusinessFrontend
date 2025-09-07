

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { AdvertismentImage, AdvertismentImageService } from '..';
import { AdvertismentImageEditUI } from '../edit/advertismentImage.edit'
import { AdvertismentImageDeleteUI } from '../delete/advertismentImage.delete'
import { Advertisement } from '../../advertisement';



@Component({
  selector: 'core-advertismentImage-index',
  templateUrl: './advertismentImage.hub.html',
  styleUrls: ['./advertismentImage.hub.scss'],
  providers: [AdvertismentImageService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    AdvertismentImageEditUI,
    AdvertismentImageDeleteUI,
    LookupComponent,
  ]
})
export class AdvertismentImageHubUI extends HubUI<AdvertismentImage> implements IHubUI<AdvertismentImage> {

  constructor(public override service: AdvertismentImageService = inject(AdvertismentImageService)) {
    super(service);
    this.advertisementLinker = new ForeignkeyLinker<Advertisement>(this.service.advertisementService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  آگهی', () => this.navigateToUrl('/core/advertisement')),
		];
  }

  public advertisementLinker: ForeignkeyLinker<Advertisement>;

  

}
