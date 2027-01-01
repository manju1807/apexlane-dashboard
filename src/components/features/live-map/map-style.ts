import type { LayerSpecification, StyleSpecification } from 'maplibre-gl';

/** The map engine cannot read CSS variables, so these repeat the theme as hexes. */
export interface MapPalette {
  land: string;
  park: string;
  water: string;
  building: string;
  border: string;
  road: string;
  mainRoad: string;
  roadEdge: string;
  label: string;
  route: string;
  routeLate: string;
  selected: string;
}

export type MapTheme = 'light' | 'dark';

export const MAP_PALETTES: Record<MapTheme, MapPalette> = {
  light: {
    land: '#f4f2fb',
    park: '#dff1e6',
    water: '#c9def8',
    building: '#e8e4f8',
    border: '#d3cdf0',
    road: '#ffffff',
    mainRoad: '#c3bbf5',
    roadEdge: '#e3dff5',
    label: '#625d7d',
    route: '#00a7bc',
    routeLate: '#ff9f43',
    selected: '#7367f0',
  },
  dark: {
    land: '#252a3c',
    park: '#26403f',
    water: '#1a2440',
    building: '#2f3450',
    border: '#3f4268',
    road: '#3b4163',
    mainRoad: '#585b88',
    roadEdge: '#22273a',
    label: '#b9b8d6',
    route: '#33c8da',
    routeLate: '#ffb269',
    selected: '#8f85f3',
  },
};

const getFillColor = (layer: LayerSpecification, colors: MapPalette) => {
  const source = 'source-layer' in layer ? layer['source-layer'] : undefined;
  if (source === 'water') {
    return colors.water;
  }
  if (source === 'buildings') {
    return colors.building;
  }
  return layer.id.startsWith('park') ? colors.park : colors.land;
};

const getLineColor = (layer: LayerSpecification, colors: MapPalette) => {
  const source = 'source-layer' in layer ? layer['source-layer'] : undefined;
  if (source === 'water') {
    return colors.water;
  }
  if (source === 'boundaries') {
    return colors.border;
  }
  if (layer.id.includes('_case')) {
    return colors.roadEdge;
  }
  return /_(mot|trunk|pri)_/.test(layer.id) ? colors.mainRoad : colors.road;
};

// These layers are invisible on purpose.
const HIDDEN_LAYERS = ['water_shadow', 'housenumber'];

const paintLayer = (
  layer: LayerSpecification,
  colors: MapPalette
): LayerSpecification => {
  if (HIDDEN_LAYERS.includes(layer.id)) {
    return layer;
  }
  switch (layer.type) {
    case 'background':
      return { ...layer, paint: { 'background-color': colors.land } };
    case 'fill': {
      const color = getFillColor(layer, colors);
      return {
        ...layer,
        paint: {
          ...layer.paint,
          'fill-color': color,
          'fill-outline-color': color,
        },
      };
    }
    case 'line':
      return {
        ...layer,
        paint: { ...layer.paint, 'line-color': getLineColor(layer, colors) },
      };
    case 'symbol':
      return {
        ...layer,
        paint: {
          ...layer.paint,
          'text-color': colors.label,
          'text-halo-color': colors.land,
          'icon-color': colors.label,
        },
      };
    default:
      return layer;
  }
};

/** Repaints a street map style with the colours of the app. */
export const applyPalette = (
  style: StyleSpecification,
  colors: MapPalette
): StyleSpecification => ({
  ...style,
  layers: style.layers.map((layer) => paintLayer(layer, colors)),
});
