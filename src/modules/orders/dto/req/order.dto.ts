import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateOrderReqDto {
  @IsNotEmpty({ each: true })
  products: ProductsDataDto[];

  @IsEmail()
  @IsNotEmpty()
  customerEmail: string;

  @IsString()
  @IsNotEmpty()
  paymentMethod: string;

  @IsNotEmpty()
  @IsNumber()
  value: number;

  @IsString()
  @IsNotEmpty()
  billingAddress: string;

  @IsString()
  @IsOptional()
  cardNumber?: string;

  @IsString()
  @IsOptional()
  cardSecurityNumber?: string;

  @IsString()
  @IsOptional()
  cardHolderName?: string;

  @IsString()
  @IsOptional()
  bankSlip?: string;
}

export class ProductsDataDto {
  @IsString()
  productId: string;

  @IsNumber()
  quantity: number;
}
