import { CreatePokemonDto } from './create-pokemon.dto';

export class UpdatePokemonDto implements Partial<CreatePokemonDto> {
  name?: string;
  notes?: string;
}
