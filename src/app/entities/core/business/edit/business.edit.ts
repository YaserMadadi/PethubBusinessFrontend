

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Business, BusinessService } from '..';
import { BusinessOwnerProfile } from '../../businessOwnerProfile';
import { City } from '../../city';
import { Industry } from '../../industry';



@Component({
  selector: 'core-business-edit',
  templateUrl: './business.edit.html',
  styleUrls: ['./business.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class BusinessEditUI extends EditUI<Business> {
    
  constructor(public override service: BusinessService = inject(BusinessService )) {
    super(service); 
    this.businessOwnerProfileLinker = new ForeignkeyLinker<BusinessOwnerProfile>(this.service.businessOwnerProfileService, true);
		this.cityLinker = new ForeignkeyLinker<City>(this.service.cityService, true);
		this.industryLinker = new ForeignkeyLinker<Industry>(this.service.industryService, true);
  }

  @Input() 
  set businessOwnerProfileLocked(value: boolean) {
    this.businessOwnerProfileLinker.locked = value;
  }

	@Input() 
  set cityLocked(value: boolean) {
    this.cityLinker.locked = value;
  }

	@Input() 
  set industryLocked(value: boolean) {
    this.industryLinker.locked = value;
  }

  public businessOwnerProfileLinker: ForeignkeyLinker<BusinessOwnerProfile>;

	public cityLinker: ForeignkeyLinker<City>;

	public industryLinker: ForeignkeyLinker<Industry>;

}
