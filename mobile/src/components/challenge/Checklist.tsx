import { View } from 'react-native';
import { Check } from '@/components/ui/Check';
import { Progress, T, Tap, ui } from '@/components/ui/core';
import { colors as c } from '@/constants/colors';
export function Checklist({
  tasks,
  checked,
  toggle,
}: {
  tasks: string[];
  checked: number[];
  toggle: (i: number) => void;
}) {
  return (
    <View style={[ui.panel, { paddingBottom: 6 }]}>
      <View style={[ui.row, { justifyContent: 'space-between', marginBottom: 8 }]}>
        <T kind="subtitle">Requirements</T>
        <T kind="label" color={c.purple}>
          {checked.length} of {tasks.length}
        </T>
      </View>
      <Progress value={checked.length / tasks.length} />
      <View style={{ marginTop: 8 }}>
        {tasks.map((task, i) => {
          const selected = checked.includes(i);
          return (
            <Tap
              key={task}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: selected }}
              onPress={() => toggle(i)}
              style={{ ...ui.row, gap: 12 }}
            >
              <Check task checked={selected} />
              <T
                kind="item"
                color={selected ? c.muted : c.text}
                style={{ flex: 1, textDecorationLine: selected ? 'line-through' : 'none' }}
              >
                {task}
              </T>
            </Tap>
          );
        })}
      </View>
    </View>
  );
}
