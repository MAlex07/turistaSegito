import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { TownsService } from './towns.service.js';
import { CreateTownDto } from './dto/create-town.dto.js';
import { UpdateTownDto } from './dto/update-town.dto.js';

@Controller('towns')
export class TownsController {
  constructor(private readonly townsService: TownsService) {}

  @Post()
  create(@Body() createTownDto: CreateTownDto) {
    return this.townsService.create(createTownDto);
  }

  @Get()
  findAll() {
    return this.townsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {

    try{
      return this.townsService.findOne(+id);
    }catch{
      throw new NotFoundException("Nincs ilyen id")
    }
    
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTownDto: UpdateTownDto) {
    try{
      return this.townsService.update(+id, updateTownDto);
    }catch{
      throw new NotFoundException("NIncs ilyen id")
    }
    
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    try{
      return this.townsService.remove(+id);
    }catch{
      throw new NotFoundException("NIncs ilyen id")
    }
    
  }
}
