import { Test, TestingModule } from '@nestjs/testing';
import { PokemonService } from './pokemon.service';

describe('PokemonService', () => {
  let service: PokemonService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PokemonService],
    }).compile();

    service = module.get<PokemonService>(PokemonService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // 🔹 Prueba GET paginado (findAll)
  it('should return a list of pokemons (paginated)', async () => {
    const result = await service.findAll(5, 0);
    expect(result).toHaveProperty('results');
    expect(result.results.length).toBeLessThanOrEqual(5);
  });

  // 🔹 Prueba GET por ID o nombre
  it('should return a specific pokemon by ID', async () => {
    const pokemon = await service.findOne('1'); // Bulbasaur
    expect(pokemon).toHaveProperty('name', 'bulbasaur');
    expect(pokemon).toHaveProperty('id', 1);
  });

  // 🔹 Prueba POST (simulado)
  it('should create a local pokemon (simulated)', async () => {
    const created = await service.create({ name: 'testmon', notes: 'Simulated test' });
    expect(created).toHaveProperty('name', 'testmon');
    expect(created).toHaveProperty('id');
  });

  // 🔹 Prueba PATCH (simulado)
  it('should update a local pokemon (simulated)', async () => {
    const created = await service.create({ name: 'patchmon' });
    const updated = await service.update(created.id, { notes: 'Updated note' });
    expect(updated).toHaveProperty('notes', 'Updated note');
  });

  // 🔹 Prueba DELETE (simulado)
  it('should delete a local pokemon (simulated)', async () => {
    const created = await service.create({ name: 'deletemon' });
    const result = await service.remove(created.id);
    expect(result).toHaveProperty('message');
  });
});
