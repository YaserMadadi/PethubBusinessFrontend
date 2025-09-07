

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Province, ProvinceService } from '..';
import { ProvinceEditUI } from '../edit/province.edit'
import { ProvinceDeleteUI } from '../delete/province.delete'
import { Country } from '../../country';
import { City } from '../../city';
import { CityEditUI } from '../../city/edit/city.edit';



@Component({
  selector: 'core-province-index',
  templateUrl: './province.hub.html',
  styleUrls: ['./province.hub.scss'],
  providers: [ProvinceService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    ProvinceEditUI,
    ProvinceDeleteUI,
    LookupComponent,
		CityEditUI,
  ]
})
export class ProvinceHubUI extends HubUI<Province> implements IHubUI<Province> {

  constructor(public override service: ProvinceService = inject(ProvinceService)) {
    super(service);
    this.countryLinker = new ForeignkeyLinker<Country>(this.service.countryService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  شهر', () => this.onAddCity()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  کشور', () => this.navigateToUrl('/core/country')),
		];
  }

  public countryLinker: ForeignkeyLinker<Country>;

  
  @ViewChild('cityEditUI')
  public cityEditUI!: CityEditUI;

  onAddCity() {
    let city = new City();
    city.province = this.currentInstance;
    this.cityEditUI.Show(city);
  }


}
