import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { City, CityService } from '..';
import { City_Business_DetailUI } from '../detail/city-business.detail';
import { City_BusinessBranch_DetailUI } from '../detail/city-businessBranch.detail';



@Component({
  selector: 'core-city-master',
  templateUrl: './city.master.html',
  styleUrls: ['./city.master.scss'],
  providers: [
    CityService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //CityEditUI,        
    //CityDeleteUI,
    City_Business_DetailUI,
				City_BusinessBranch_DetailUI
  ]
})
export class CityMasterUI extends MasterUI<City> implements IMasterUI<City> {

  constructor() {
    super(inject(CityService))
  }


}
