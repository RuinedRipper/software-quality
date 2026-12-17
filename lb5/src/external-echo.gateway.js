export class ExternalEchoGateway {
  constructor(baseUrl = 'https://postman-echo.com') {
    this.baseUrl = baseUrl;
  }

  async sendOrder(orderId, total) {
    const params = new URLSearchParams({ orderId, total: String(total) });
    const response = await fetch(`${this.baseUrl}/get?${params}`);

    if (!response.ok) {
      throw new Error(`External service error: ${response.status}`);
    }

    const { args } = await response.json();
    return { orderId: args.orderId, total: Number(args.total) };
  }
}
