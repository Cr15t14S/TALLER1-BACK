// src/pokemon/pokemon.controller.ts
import {
  Controller,
  Get,
  Query,
  Param,
  Post,
  Body,
  Patch,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { PokemonService } from './pokemon.service';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly service: PokemonService) {}

  /**
   * GET /pokemon?limit=&offset=
   * Retorna lista paginada desde PokéAPI
   */
  @Get()
  async findAll(@Query('limit') limit = '20', @Query('offset') offset = '0') {
    const L = parseInt(limit, 10);
    const O = parseInt(offset, 10);
    return this.service.findAll(L, O);
  }

    /*
   GET /pokemon/:idOrName
   */
  @Get(':idOrName')
  async findOne(@Param('idOrName') idOrName: string) {
    return this.service.findOne(idOrName);
  }

   /*
   POST /pokemon
   */
  @Post()
  async create(@Body() dto: CreatePokemonDto) {
    return this.service.create(dto);
  }

   /*
   PATCH /pokemon/:id
   */
  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePokemonDto) {
    return this.service.update(id, dto);
  }

   /*
   DELETE /pokemon/:id
   */
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
