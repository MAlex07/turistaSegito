import { IsInt, IsPositive, IsString, MinLength } from "class-validator"

export class CreateTownDto {
    
    @IsString()
    @MinLength(2)
    name: string

    @IsInt()
    @IsPositive()
    population: number

    @IsInt()
    @IsPositive()
    area: number
}
