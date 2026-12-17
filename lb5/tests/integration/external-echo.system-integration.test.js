import { test, expect } from 'vitest';
import { ExternalEchoGateway } from '../../src/external-echo.gateway.js';

test('ExternalEchoGateway exchanges order data with Postman Echo', async () => {
  const gateway = new ExternalEchoGateway();

  const result = await gateway.sendOrder('ORD-001', 270);

  expect(result).toEqual({ orderId: 'ORD-001', total: 270 });
}, 10_000);
