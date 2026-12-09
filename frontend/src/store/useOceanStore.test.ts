import { describe, it, expect, beforeEach } from 'vitest';
import { useOceanStore } from './useOceanStore';

describe('useOceanStore', () => {
  beforeEach(() => {
    useOceanStore.setState({
      selectedVariable: 'temperature',
      depthLevel: 0,
      isPlaying: false,
      is3DVolumeBlockEnabled: false,
      layerStatus: {}
    });
  });

  it('updates selectedVariable', () => {
    useOceanStore.getState().setSelectedVariable('salinity');
    expect(useOceanStore.getState().selectedVariable).toBe('salinity');

    useOceanStore.getState().setSelectedVariable('chlorophyll');
    expect(useOceanStore.getState().selectedVariable).toBe('chlorophyll');
  });

  it('updates depthLevel', () => {
    useOceanStore.getState().setDepthLevel(250);
    expect(useOceanStore.getState().depthLevel).toBe(250);
  });

  it('toggles playback and 3D volume block state', () => {
    expect(useOceanStore.getState().isPlaying).toBe(false);
    useOceanStore.getState().setIsPlaying(true);
    expect(useOceanStore.getState().isPlaying).toBe(true);

    expect(useOceanStore.getState().is3DVolumeBlockEnabled).toBe(false);
    useOceanStore.getState().toggle3DVolumeBlock();
    expect(useOceanStore.getState().is3DVolumeBlockEnabled).toBe(true);
  });

  it('records layerStatus for error and ok states', () => {
    useOceanStore.getState().setLayerStatus('temperature', {
      state: 'error',
      message: 'Upstream unavailable'
    });
    expect(useOceanStore.getState().layerStatus.temperature).toEqual({
      state: 'error',
      message: 'Upstream unavailable'
    });

    useOceanStore.getState().setLayerStatus('temperature', { state: 'ok' });
    expect(useOceanStore.getState().layerStatus.temperature).toEqual({ state: 'ok' });
  });
});
