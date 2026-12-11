import { Injectable } from '@nestjs/common';
import { CreatePoitypeDto } from './dto/create-poitype.dto.js';
import { UpdatePoitypeDto } from './dto/update-poitype.dto.js';

@Injectable()
export class PoitypesService {
  create(createPoitypeDto: CreatePoitypeDto) {
    return 'This action adds a new poitype';
  }

  findAll() {
    return `This action returns all poitypes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} poitype`;
  }

  update(id: number, updatePoitypeDto: UpdatePoitypeDto) {
    return `This action updates a #${id} poitype`;
  }

  remove(id: number) {
    return `This action removes a #${id} poitype`;
  }
}
