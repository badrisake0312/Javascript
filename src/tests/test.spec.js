import {test, expect} from '@playwright/test';
import { CookieNoticePage } from '../pages/CookieNoticePage';
import { CarsPage } from '../pages/CarsPage';
import { CarHirePage } from '../pages/CarHirePage';


test('test',async({ page })=>{

  const Cookie = new CookieNoticePage(page);
  await  Cookie.gotoCookieNoticePage();
  await Cookie.Cookie();

  const Cars=new CarsPage(page);
  Cars.Cars();

  const CarHire=new CarHirePage(page);
  CarHire.CarHire();


})