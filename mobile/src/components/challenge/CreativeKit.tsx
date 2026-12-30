import * as Clipboard from 'expo-clipboard';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import { Button, T, Tap, ui } from '@/components/ui/core';
import { colors as c } from '@/constants/colors';
import { images } from '@/constants/images';
import { openLink, shareResource } from '@/services/resources';

const palette = [
  ['Primary', 'Main actions', '#6F4E37'],
  ['Secondary', 'Supporting details', '#D4A373'],
  ['Background', 'Warm page surfaces', '#FAF3E0'],
  ['Text', 'Headlines and body', '#292524'],
  ['Accent', 'Small highlights', '#E9C46A'],
];
export function ColorSwatch({ name, use, hex }: { name: string; use: string; hex: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (copied) {
      const t = setTimeout(() => setCopied(false), 1600);
      return () => clearTimeout(t);
    }
  }, [copied]);
  async function copy() {
    try {
      if (!(await Clipboard.setStringAsync(hex))) throw Error();
      setCopied(true);
    } catch {
      Alert.alert('Couldn’t copy this color', hex);
    }
  }
  return (
    <Tap
      accessibilityLabel={'Copy ' + name + ' ' + hex}
      onPress={copy}
      style={{
        ...ui.panel,
        ...ui.row,
        gap: 12,
        paddingHorizontal: 14,
        paddingVertical: 6,
        minHeight: 80,
        borderRadius: 18,
      }}
    >
      <View style={{ width: 64, height: 64, borderRadius: 14, backgroundColor: hex }} />
      <View style={{ flex: 1, gap: 2 }}>
        <T kind="action">{name}</T>
        <T kind="caption" color={c.muted}>
          {use}
        </T>
      </View>
      <T accessibilityLiveRegion="polite" kind="label" color={c.purple} style={{ minWidth: 84 }}>
        {copied ? 'Copied!' : hex}
      </T>
    </Tap>
  );
}
const art = images.branding;
export function CreativeKit() {
  return (
    <>
      <T kind="subtitle">01 Color palette</T>
      {palette.map(([name, use, hex]) => (
        <ColorSwatch key={hex} {...{ name, use, hex }} />
      ))}
      <T kind="subtitle">02 Typography</T>
      <View style={[ui.panel, { gap: 8, paddingVertical: 18 }]}>
        <T kind="title" style={{ fontFamily: 'PlayfairDisplay_700Bold' }}>
          Brewly
        </T>
        <T kind="small" color={c.muted}>
          Playfair Display Bold / 32 px / Heading
        </T>
        <T>Freshly roasted, served warm.</T>
        <T kind="small" color={c.muted}>
          Inter Regular / 16 px / Body
        </T>
        <T kind="action">Order now</T>
        <T kind="small" color={c.muted}>
          Inter Semi Bold / 16 px / Button
        </T>
        <View style={ui.row}>
          {['Playfair Display', 'Inter'].map((font) => (
            <Button
              key={font}
              soft
              style={ui.fill}
              title={font + ' ↗'}
              onPress={() =>
                openLink('https://fonts.google.com/specimen/' + font.replace(' ', '+'))
              }
            />
          ))}
        </View>
      </View>
      <T kind="subtitle">03 Visual assets</T>
      <View style={[ui.panel, ui.center, { gap: 8 }]}>
        <Tap
          accessibilityLabel="Share latte illustration"
          onPress={() => shareResource(art.latte, 'latte')}
        >
          <Image source={art.latte} contentFit="contain" style={{ width: 240, height: 128 }} />
        </Tap>
        <View style={ui.row}>
          {(['drink', 'bag', 'favorite'] as const).map((key) => (
            <Tap
              key={key}
              style={ui.center}
              accessibilityLabel={'Share ' + key + ' icon'}
              onPress={() => shareResource(art[key], key)}
            >
              <Image source={art[key]} contentFit="contain" style={{ width: 28, height: 28 }} />
            </Tap>
          ))}
        </View>
      </View>
      <T kind="small" color={c.muted}>
        Try soft café light, rounded shapes and warm neutrals. Use the cup, bag or heart as a
        starting point. Tap an illustration to share it.
      </T>
      <Button
        soft
        title="Explore coffee photography ↗"
        onPress={() => openLink('https://unsplash.com/s/photos/coffee')}
      />
      <T kind="subtitle">04 Design guidance</T>
      <View style={[ui.panel, { gap: 10 }]}>
        {[
          ['Spacing', 'Use 8 px steps and 24 px side margins.'],
          ['Corners', 'Try 16 px on cards and 12 px on controls.'],
          ['Hierarchy', 'Group related details. Leave more room between different groups.'],
        ].map(([title, body]) => (
          <View key={title} style={{ gap: 10 }}>
            <T kind="action">{title}</T>
            <T kind="small" color={c.muted}>
              {body}
            </T>
          </View>
        ))}
      </View>
    </>
  );
}
