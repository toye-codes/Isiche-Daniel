const majorKeys = ["C", "Db", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"] as const;
const minorKeys = ["Cm", "C#m", "Dm", "Ebm", "Em", "Fm", "F#m", "Gm", "G#m", "Am", "Bbm", "Bm"] as const;

export function MusicalKeySelect({ value = "" }: { value?: string | null }) {
  const allKeys: readonly string[] = [...majorKeys, ...minorKeys];
  const selectedValue = value ?? "";
  const isLegacyValue = selectedValue !== "" && !allKeys.includes(selectedValue);

  return (
    <label>
      Musical key
      <select name="musicalKey" required defaultValue={selectedValue}>
        <option value="" disabled>Select a musical key</option>
        {isLegacyValue && <option value={selectedValue}>{selectedValue} (saved value)</option>}
        <optgroup label="Major">
          {majorKeys.map((key) => <option key={key} value={key}>{key}</option>)}
        </optgroup>
        <optgroup label="Minor">
          {minorKeys.map((key) => <option key={key} value={key}>{key}</option>)}
        </optgroup>
      </select>
    </label>
  );
}
