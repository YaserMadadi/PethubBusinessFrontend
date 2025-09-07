

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { BusinessBranch, BusinessBranchService } from '..';
import { Business } from '../../business';
import { City } from '../../city';



@Component({
  selector: 'core-businessBranch-edit',
  templateUrl: './businessBranch.edit.html',
  styleUrls: ['./businessBranch.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class BusinessBranchEditUI extends EditUI<BusinessBranch> {
    
  constructor(public override service: BusinessBranchService = inject(BusinessBranchService )) {
    super(service); 
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);
		this.cityLinker = new ForeignkeyLinker<City>(this.service.cityService, true);
  }

  @Input() 
  set businessLocked(value: boolean) {
    this.businessLinker.locked = value;
  }

	@Input() 
  set cityLocked(value: boolean) {
    this.cityLinker.locked = value;
  }

  public businessLinker: ForeignkeyLinker<Business>;

	public cityLinker: ForeignkeyLinker<City>;

}
