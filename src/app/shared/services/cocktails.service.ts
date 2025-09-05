import {Injectable} from '@angular/core';
import {Cocktail} from '../interfaces';
import {httpResource} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CocktailsService {
  BASE_URL = 'https://restapi.fr/api/acocktails';

  cocktailsResource = httpResource<Cocktail[]>(() => this.BASE_URL);
}
