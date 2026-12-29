export function createHouses() {
  const houses = [
    {
      id: 'house-1',
      name: 'Old Manor',
      x: 170,
      y: 105,
      width: 145,
      height: 100,
      wallColor: '#3a2c24',
      roofColor: '#221712',
      investigated: false,
    },
    {
      id: 'house-2',
      name: 'Clockmaker Shop',
      x: 450,
      y: 135,
      width: 150,
      height: 105,
      wallColor: '#2c333b',
      roofColor: '#191e24',
      investigated: false,
    },
    {
      id: 'house-3',
      name: 'Harbor Cabin',
      x: 680,
      y: 410,
      width: 140,
      height: 100,
      wallColor: '#362d26',
      roofColor: '#201914',
      investigated: false,
    },
    {
      id: 'house-4',
      name: 'Abandoned Chapel',
      x: 140,
      y: 445,
      width: 140,
      height: 105,
      wallColor: '#2e2b33',
      roofColor: '#1a181f',
      investigated: false,
    },
  ];

  return {
    list: houses,

    render(ctx) {
      for (const house of this.list) {
        // Ground shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.fillRect(house.x + 8, house.y + 10, house.width, house.height);

        // Walls
        ctx.fillStyle = house.wallColor;
        ctx.fillRect(house.x, house.y, house.width, house.height);

        // Weathered roof
        ctx.fillStyle = house.roofColor;
        ctx.fillRect(house.x - 6, house.y - 14, house.width + 12, 18);

        // Boarded-up windows
        ctx.fillStyle = '#0d1014';
        ctx.fillRect(house.x + 18, house.y + 24, 24, 22);
        ctx.fillRect(house.x + house.width - 42, house.y + 24, 24, 22);

        ctx.strokeStyle = '#523b2c';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(house.x + 18, house.y + 30);
        ctx.lineTo(house.x + 42, house.y + 40);
        ctx.moveTo(house.x + house.width - 42, house.y + 40);
        ctx.lineTo(house.x + house.width - 18, house.y + 30);
        ctx.stroke();

        // Dark doorway
        ctx.fillStyle = '#120e0c';
        ctx.fillRect(house.x + house.width / 2 - 14, house.y + house.height - 34, 28, 34);

        // Outline (green when investigated, muted gray otherwise)
        ctx.strokeStyle = house.investigated ? '#3fb950' : '#484f58';
        ctx.lineWidth = 2;
        ctx.strokeRect(house.x, house.y, house.width, house.height);

        // Label
        ctx.fillStyle = '#c9d1d9';
        ctx.font = '12px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(house.name, house.x + house.width / 2, house.y - 20);
      }
    },
  };
}
