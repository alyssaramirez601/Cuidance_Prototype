import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Button } from '@/components/Button';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { TextInput } from '@/components/TextInput';
import { layout, radius, space, stroke, type } from '@/constants/tokens';
import { makeStyles, useTheme } from '@/hooks/useTheme';
import { scanCopy } from '@/data/exploreCopy';
import { isBarcode } from '@/lib/barcode';

// Prototype screen 08B. Product barcodes only (EAN and UPC), and the camera stops after the first read
export default function ScanScreen() {
  const styles = useStyles();
  const router = useRouter();
  const { g } = useTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const [typed, setTyped] = useState('');
  const [touched, setTouched] = useState(false);
  const handled = useRef(false);

  function open(code: string) {
    router.push({ pathname: '/explore/barcode/[code]', params: { code } });
  }

  function onScanned(result: BarcodeScanningResult) {
    if (handled.current || !isBarcode(result.data)) return;
    handled.current = true;
    open(result.data);
    // Lets them scan another product after coming back
    setTimeout(() => {
      handled.current = false;
    }, 2000);
  }

  const valid = isBarcode(typed);

  return (
    <Screen>
      <PageHeader title={scanCopy.title} intro={scanCopy.intro} backTo="/explore" />

      <View style={styles.cameraBox}>
        {permission?.granted ? (
          <>
            <CameraView
              style={StyleSheet.absoluteFill}
              facing="back"
              barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e'] }}
              onBarcodeScanned={onScanned}
              accessibilityLabel={scanCopy.aim}
            />
            {/* Dec 1 blend: four corner brackets instead of a full box, like Ulta's scanner */}
            <View style={styles.frame} pointerEvents="none">
              <View style={[styles.corner, styles.tl]} />
              <View style={[styles.corner, styles.tr]} />
              <View style={[styles.corner, styles.bl]} />
              <View style={[styles.corner, styles.br]} />
            </View>
            <View style={styles.aim} pointerEvents="none">
              <Text style={styles.aimText}>{scanCopy.aim}</Text>
            </View>
          </>
        ) : (
          <View style={styles.permission}>
            <Text style={styles.permissionTitle}>{scanCopy.permissionTitle}</Text>
            <Text style={styles.permissionBody}>
              {permission && !permission.canAskAgain ? scanCopy.deniedBody : scanCopy.permissionBody}
            </Text>
            {!permission || permission.canAskAgain ? <Button label={scanCopy.allowCamera} onPress={requestPermission} /> : null}
          </View>
        )}
      </View>

      {/* The typing part sits on a sheet that overlaps the camera, like the blend mockup */}
      <View style={[styles.sheet, { boxShadow: g.shadowPaper }]}>
      <View style={styles.grabber} />
      <Text style={styles.heading} accessibilityRole="header">
        {scanCopy.orType}
      </Text>
      <TextInput
        label={scanCopy.barcodeLabel}
        helper={scanCopy.barcodeHelper}
        value={typed}
        onChangeText={(text) => setTyped(text.replace(/\D/g, ''))}
        onBlur={() => setTouched(true)}
        error={touched && typed && !valid ? scanCopy.barcodeError : undefined}
        keyboardType="number-pad"
        returnKeyType="search"
        onSubmitEditing={() => valid && open(typed)}
        maxLength={14}
      />
      <Button label={scanCopy.lookUp} state={valid ? undefined : 'disabled'} onPress={() => open(typed)} />
      <Button label={scanCopy.enterManually} style="ghost" onPress={() => router.push('/explore/add-product')} />
      </View>
    </Screen>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  cameraBox: {
    aspectRatio: 4 / 5,
    marginHorizontal: -layout.screenEdge,
    borderRadius: radius.medium,
    overflow: 'hidden',
    backgroundColor: c.brand,
  },
  // A wide box like a barcode, so it's clear what to line up
  frame: {
    position: 'absolute',
    left: '12%',
    right: '12%',
    top: '34%',
    bottom: '34%',
  },
  corner: {
    position: 'absolute',
    width: space[32],
    height: space[32],
    borderColor: c.onBrand,
  },
  tl: { left: 0, top: 0, borderLeftWidth: stroke.strong * 2, borderTopWidth: stroke.strong * 2, borderTopLeftRadius: radius.small },
  tr: { right: 0, top: 0, borderRightWidth: stroke.strong * 2, borderTopWidth: stroke.strong * 2, borderTopRightRadius: radius.small },
  bl: { left: 0, bottom: 0, borderLeftWidth: stroke.strong * 2, borderBottomWidth: stroke.strong * 2, borderBottomLeftRadius: radius.small },
  br: { right: 0, bottom: 0, borderRightWidth: stroke.strong * 2, borderBottomWidth: stroke.strong * 2, borderBottomRightRadius: radius.small },
  sheet: {
    gap: space[12],
    marginTop: -space[48],
    marginHorizontal: -layout.screenEdge,
    padding: layout.screenEdge,
    borderTopLeftRadius: space[24],
    borderTopRightRadius: space[24],
    backgroundColor: c.surface,
  },
  grabber: {
    alignSelf: 'center',
    width: space[32] + space[8],
    height: space[4],
    borderRadius: radius.pill,
    backgroundColor: c.border,
  },
  aim: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: space[48] + space[16],
    alignItems: 'center',
  },
  aimText: {
    ...type.label,
    color: c.onBrand,
    paddingHorizontal: space[12],
    paddingVertical: space[4],
    borderRadius: radius.pill,
    backgroundColor: c.brand,
    overflow: 'hidden',
  },
  permission: {
    flex: 1,
    justifyContent: 'center',
    gap: space[12],
    padding: layout.screenEdge,
    paddingBottom: space[48] + space[24],
    backgroundColor: c.surfaceWarm,
  },
  permissionTitle: {
    ...type.title,
    color: c.ink,
  },
  permissionBody: {
    ...type.body,
    color: c.ink,
  },
  heading: {
    ...type.title,
    color: c.ink,
  },
}));
