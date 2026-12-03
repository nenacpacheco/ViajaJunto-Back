import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { describe, expect, it } from 'vitest';
import { CreateTripDto } from './create-trip.dto.js';

const check = (currency?: unknown) =>
  validate(plainToInstance(CreateTripDto, { name: 'Eurotrip', currency }));

describe('CreateTripDto currency', () => {
  it.each(['BRL', 'EUR', 'USD', 'JPY'])('accepts %s', async (currency) => {
    expect(await check(currency)).toHaveLength(0);
  });

  it('accepts a trip without a currency (it defaults to BRL)', async () => {
    expect(await check(undefined)).toHaveLength(0);
  });

  it('normalizes lower-case codes', async () => {
    const dto = plainToInstance(CreateTripDto, {
      name: 'Eurotrip',
      currency: 'eur',
    });

    expect(await validate(dto)).toHaveLength(0);
    expect(dto.currency).toBe('EUR');
  });

  it.each(['XXX1', 'EU', 'ABC', '€', 123])('rejects %j', async (currency) => {
    const errors = await check(currency);

    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('currency');
  });
});

describe('CreateTripDto color', () => {
  const checkColor = (color?: unknown) =>
    validate(plainToInstance(CreateTripDto, { name: 'Eurotrip', color }));

  it.each(['BLUE', 'GREEN', 'PURPLE'])('accepts %s', async (color) => {
    expect(await checkColor(color)).toHaveLength(0);
  });

  it('accepts a trip without a colour, or null to remove it', async () => {
    expect(await checkColor(undefined)).toHaveLength(0);
    expect(await checkColor(null)).toHaveLength(0);
  });

  it.each(['blue', '#1759a7', 'BLACK', 3])('rejects %j', async (color) => {
    const errors = await checkColor(color);

    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('color');
  });
});
