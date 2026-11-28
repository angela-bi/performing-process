import { Panel } from './Panel';
import type { PanelDoc, SliderState } from '../App';

interface Props {
  doc: PanelDoc;
  onDocChange: (changes: Partial<PanelDoc>) => void;
  onFocus: () => void;
  zIndex: number;
  slider: SliderState;
  onClose: () => void;
  onChange: (id: string, value: number) => void;
}

export function Slider({ doc, onDocChange, onFocus, zIndex, slider, onClose, onChange }: Props) {
  return (
    <Panel
      label={`slider`}
      headerColor="#f5f5f5"
      doc={doc}
      onChange={onDocChange}
      onFocus={onFocus}
      zIndex={zIndex}
      minW={200}
      minH={80}
      onClose={onClose}
    >
      <div style={{ padding: '16px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#888', fontFamily: 'Montserrat, sans-serif' }}>
          <span>{slider.min}</span>
          <span style={{ color: '#333', fontWeight: 500 }}>{slider.value}</span>
          <span>{slider.max}</span>
        </div>
        <input
          type="range"
          min={slider.min}
          max={slider.max}
          step={slider.step}
          value={slider.value}
          onChange={e => onChange(slider.id, Number(e.target.value))}
          style={{ width: '100%', accentColor: '#ED225E', cursor: 'pointer' }}
        />
      </div>
    </Panel>
  );
}