export function createHouses() {
  const houses = [
    {
      id: 'house-1',
      name: 'Old Manor',
      x: 180,
      y: 110,
      width: 140,
      height: 100,
      color: '#6e4c36',
      roofColor: '#4a2f20',
      investigated: false,
    },
    {
      id: 'house-2',
      name: 'Clockmaker Shop',
      x: 450,
      y: 140,
      width: 150,
      height: 110,
      color: '#4e5d6c',
      roofColor: '#2f3a45',
      investigated: false,
    },
    {
      id: 'house-3',
      name: 'Harbor Cabin',
      x: 680,
      y: 380,
      width: 140,
      height: 100,
      color: '#5a4a3a',
      roofColor: '#3a2d22',
      investigated: false,
    },
  ];

  return {
    list: houses,

    render(ctx) {
      for (const house of this.list) {
        ctx.fillStyle = house.color;
        ctx.fillRect(house.x, house.y, house.width, house.height);

        ctx.fillStyle = house.roofColor;
        ctx.fillRect(house.x - 4, house.y - 12, house.width + 8, 16);

        ctx.strokeStyle = house.investigated ? '#3fb950' : '#8b949e';
        ctx.lineWidth = 2;
        ctx.strokeRect(house.x, house.y, house.width, house.height);

        ctx.fillStyle = '#e6edf3';
        ctx.font = '12px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(house.name, house.x + house.width / 2, house.y + house.height / 2 + 4);
      }
    },
  };
}
