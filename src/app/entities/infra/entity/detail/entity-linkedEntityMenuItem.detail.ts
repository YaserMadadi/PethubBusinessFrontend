
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Entity, EntityServiceCollection } from '../../entity';
import { LinkedEntityMenuItem, LinkedEntityMenuItemBuilder } from '../../linkedEntityMenuItem';
import { LinkedEntityMenuItemEditUI } from '../../linkedEntityMenuItem/edit/linkedEntityMenuItem.edit'
import { LinkedEntityMenuItemDeleteUI } from '../../linkedEntityMenuItem/delete/linkedEntityMenuItem.delete'



@Component({
  selector: 'infra-entity-linkedEntityMenuItem-detail',
  templateUrl: './entity-linkedEntityMenuItem.detail.html',
  styleUrls: ['./entity-linkedEntityMenuItem.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    LinkedEntityMenuItemEditUI,        
    LinkedEntityMenuItemDeleteUI,
  ]
}) 
export class Entity_LinkedEntityMenuItem_DetailUI extends DetailUI<Entity, LinkedEntityMenuItem> {

  constructor(private serviceCollection: EntityServiceCollection = inject(EntityServiceCollection)) {
    super(serviceCollection.CollectionOfLinkedEntityMenuItem.bind(serviceCollection), inject(LinkedEntityMenuItemBuilder));
    this.currentInstance = new LinkedEntityMenuItem();
  }

  @Input()
  public set entity(value: Entity) {
    this.masterInstance = { ...value };
    //this.currentInstance.entity = { ...value };
    this.sourceInstance.entity = { ...value };
  }

  

}
