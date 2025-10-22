import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import axios from 'axios';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { Pokemon } from './interface/pokemon.interface';

@Injectable()
export class PokemonService {
  private readonly baseUrl = 'https://pokeapi.co/api/v2/pokemon';
  private localStore = new Map<number, any>();
  private nextLocalId = 100000; 

    /*
   * GET /pokemon?limit=&offset=
   */
  async findAll(limit = 20, offset = 0) {
    if (limit <= 0 || offset < 0) {
      throw new BadRequestException('Parámetros de paginación inválidos');
    }

    const url = `${this.baseUrl}?limit=${limit}&offset=${offset}`;
    const response = await axios.get(url);
    return response.data; // contiene count, next, previous, results
  }

   /*
   GET /pokemon/:idOrName
   */
  async findOne(idOrName: string): Promise<Pokemon> {
    try {
      const response = await axios.get<Pokemon>(`${this.baseUrl}/${idOrName}`);
      return response.data;
    } catch {
      // Buscar en almacenamiento local simulado
      const local = Array.from(this.localStore.values()).find(
        (p) => p.id.toString() === idOrName || p.name === idOrName,
      );
      if (local) return local;
      throw new NotFoundException(`Pokémon ${idOrName} no encontrado`);
    }
  }

   /*
   POST /pokemon
   */
  async create(dto: CreatePokemonDto) {
    if (!dto.name) throw new BadRequestException('El nombre es obligatorio');

    const newPokemon = {
      id: this.nextLocalId++,
      name: dto.name,
      notes: dto.notes || null,
      source: 'local-simulated',
      createdAt: new Date().toISOString(),
    };

    this.localStore.set(newPokemon.id, newPokemon);
    return newPokemon;
  }

  async update(id: number, dto: UpdatePokemonDto) {
    const existing = this.localStore.get(id);
    if (!existing) throw new NotFoundException(`Pokémon local con ID ${id} no encontrado`);

    const updated = { ...existing, ...dto, updatedAt: new Date().toISOString() };
    this.localStore.set(id, updated);
    return updated;
  }

    /*
   DELETE /pokemon/:id
   */
  async remove(id: number) {
    const existed = this.localStore.delete(id);
    if (!existed) throw new NotFoundException(`Pokémon local con ID ${id} no encontrado`);
    return { message: `Pokémon local ${id} eliminado correctamente` };
  }
}
