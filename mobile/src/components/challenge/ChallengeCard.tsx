import { Image } from 'expo-image';
import { View } from 'react-native';
import { Chips, T, ui } from '@/components/ui/core';
import { images } from '@/constants/images';
import { colors as c } from '@/constants/colors';
import type { Challenge } from '@/types/challenge';
export function ChallengeCard({ brief }: { brief: Challenge }) {
  return (
    <View style={{ gap: 16 }}>
      <View
        style={[
          ui.row,
          ui.shadow,
          {
            minHeight: 112,
            borderRadius: 20,
            backgroundColor: c.sky,
            paddingHorizontal: 20,
            paddingVertical: 12,
          },
        ]}
      >
        <Image
          source={images.illustrations.cupBlue}
          contentFit="contain"
          style={{ width: 80, height: 80 }}
        />
        <View style={{ flex: 1, gap: 4 }}>
          <T kind="label" color={c.purple} style={{ fontSize: 12 }}>
            CLIENT / BREWLY
          </T>
          <T kind="heading">{brief.title}</T>
        </View>
      </View>
      <View style={{ marginTop: -4 }}>
        <Chips values={[brief.level, brief.minutes + ' min', 'Mobile apps']} />
      </View>
      <T>{brief.description}</T>
      <View style={[ui.panel, ui.shadow, { gap: 6, paddingVertical: 12 }]}>
        <T kind="subtitle">Requirements</T>
        {brief.requirements.map((line) => (
          <View style={ui.row} key={line}>
            <T kind="item">•</T>
            <T kind="item" style={ui.fill}>
              {line}
            </T>
          </View>
        ))}
      </View>
      <View>
        {[
          ['Constraint', brief.constraint],
          ['Practice', brief.practice],
          ['Bonus', brief.bonus],
        ].map(([label, value]) => (
          <View key={label} style={[ui.row, { minHeight: 26 }]}>
            <T kind="small" color={c.purple} style={{ width: 88, fontFamily: 'Inter_600SemiBold' }}>
              {label}
            </T>
            <T kind="small" style={ui.fill}>
              {value}
            </T>
          </View>
        ))}
      </View>
    </View>
  );
}
