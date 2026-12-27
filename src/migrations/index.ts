import * as migration_20261226_201436_initial from './20261226_201436_initial';

export const migrations = [
  {
    up: migration_20261226_201436_initial.up,
    down: migration_20261226_201436_initial.down,
    name: '20261226_201436_initial'
  },
];
