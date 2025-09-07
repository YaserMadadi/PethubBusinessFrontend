
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Country } from '../country';

import { City } from '../city';



export class Province extends BaseEntity implements IBaseEntity<Province> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Province.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'province', 'استان');

  //endregion

  //#region Fields

	public country?: Country = new Country();
	
	public title: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfCity: City[] = [];

  //#endregion

  public static Validate(province: Province) : boolean {
    let result = 
      Validator.Validate(province.country) &&
		Validator.Validate(province.title) &&
		Validator.Validate(province.descriptor);

    if(result === false)
      console.log('Province is unvalid : ', province);

    return result;
  }
}
