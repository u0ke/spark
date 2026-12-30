import { Asset } from 'expo-asset';
import * as Sharing from 'expo-sharing';
import { Alert, Linking, Platform } from 'react-native';

export async function shareResource(source: number, name: string) {
  try {
    const asset = Asset.fromModule(source);
    if (Platform.OS === 'web') {
      const a = document.createElement('a');
      a.href = asset.uri;
      a.download = 'brewly-' + name + '.svg';
      a.click();
      return;
    }
    await asset.downloadAsync();
    if (!asset.localUri || !(await Sharing.isAvailableAsync())) throw Error();
    await Sharing.shareAsync(asset.localUri, {
      mimeType: 'image/svg+xml',
      UTI: 'public.svg-image',
      dialogTitle: 'Brewly ' + name,
    });
  } catch {
    Alert.alert('Couldn’t share this illustration', 'Please try again.');
  }
}
export function openLink(url: string) {
  void Linking.openURL(url).catch(() => Alert.alert('Couldn’t open this link'));
}
