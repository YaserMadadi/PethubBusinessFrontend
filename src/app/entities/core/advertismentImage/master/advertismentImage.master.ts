import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { AdvertismentImage, AdvertismentImageService } from '..';



@Component({
  selector: 'core-advertismentImage-master',
  templateUrl: './advertismentImage.master.html',
  styleUrls: ['./advertismentImage.master.scss'],
  providers: [
    AdvertismentImageService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //AdvertismentImageEditUI,        
    //AdvertismentImageDeleteUI,
    // No Item...
  ]
})
export class AdvertismentImageMasterUI extends MasterUI<AdvertismentImage> implements IMasterUI<AdvertismentImage> {

  constructor() {
    super(inject(AdvertismentImageService))
  }


}
