import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AddToBoardSheet } from '@/components/AddToBoardSheet';
import { Button } from '@/components/Button';
import { Toast } from '@/components/Toast';
import { Icon } from '@/components/Icon';
import { layout as layoutTokens, radius, sizes, space } from '@/constants/tokens';
import { useColors } from '@/hooks/useTheme';
import { savedCopy } from '@/data/appCopy';
import { useUserProducts } from '@/hooks/useUserProducts';

type ProductActionsProps = {
  userId: string;
  productId: string;
  // Partner products only get Save, so partner content stays out of Owned and boards
  saveOnly?: boolean;
  // `bar`: the product page's bottom bar (Dec 1 blend): Save to a list, plus a heart for Save.
  // `own`: just I own this, for the page body
  layout?: 'stack' | 'bar' | 'own';
};

// Save, I own this and Add to board for a product page. Saving writes to user_products
export function ProductActions({ userId, productId, saveOnly = false, layout = 'stack' }: ProductActionsProps) {
  const { state, find, update, actionError } = useUserProducts(userId);
  const [busy, setBusy] = useState<'saved' | 'owned' | null>(null);
  const [toast, setToast] = useState('');
  const [boardOpen, setBoardOpen] = useState(false);
  const mine = find(productId);
  const ready = state.status === 'ready';

  async function toggle(field: 'saved' | 'owned') {
    setToast('');
    setBusy(field);
    const turningOn = !mine?.[field];
    const ok = await update(productId, { [field]: turningOn });
    setBusy(null);
    if (ok && turningOn) setToast(field === 'saved' ? savedCopy.savedToast : savedCopy.ownedToast);
  }

  if (layout === 'bar') {
    return (
      <View style={styles.actions}>
        <View style={styles.row}>
          <View style={styles.cell}>
            <Button label={savedCopy.saveToList} onPress={() => setBoardOpen(true)} />
          </View>
          <HeartButton saved={Boolean(mine?.saved)} disabled={!ready} onPress={() => toggle('saved')} />
        </View>
        {toast ? <Toast type="success" message={toast} /> : null}
        {actionError ? <Toast type="error" message={actionError} /> : null}
        <AddToBoardSheet visible={boardOpen} onClose={() => setBoardOpen(false)} userId={userId} kind="product" pinRef={productId} />
      </View>
    );
  }

  if (layout === 'own') {
    return (
      <View style={styles.actions}>
        <Button
          label={mine?.owned ? savedCopy.ownedButton : savedCopy.own}
          style={mine?.owned ? 'primary' : 'secondary'}
          state={ready ? undefined : 'disabled'}
          loading={busy === 'owned'}
          onPress={() => toggle('owned')}
        />
        {toast ? <Toast type="success" message={toast} /> : null}
      </View>
    );
  }

  return (
    <View style={styles.actions}>
      <View style={styles.row}>
        <View style={styles.cell}>
          <Button
            label={mine?.saved ? savedCopy.savedButton : savedCopy.save}
            style={mine?.saved ? 'primary' : 'secondary'}
            state={ready ? undefined : 'disabled'}
            loading={busy === 'saved'}
            onPress={() => toggle('saved')}
          />
        </View>
        {saveOnly ? null : (
          <View style={styles.cell}>
            <Button
              label={mine?.owned ? savedCopy.ownedButton : savedCopy.own}
              style={mine?.owned ? 'primary' : 'secondary'}
              state={ready ? undefined : 'disabled'}
              loading={busy === 'owned'}
              onPress={() => toggle('owned')}
            />
          </View>
        )}
      </View>
      {saveOnly ? null : <Button label={savedCopy.addToBoard} style="ghost" onPress={() => setBoardOpen(true)} />}
      {toast ? <Toast type="success" message={toast} /> : null}
      {actionError ? <Toast type="error" message={actionError} /> : null}
      {saveOnly ? null : (
        <AddToBoardSheet visible={boardOpen} onClose={() => setBoardOpen(false)} userId={userId} kind="product" pinRef={productId} />
      )}
    </View>
  );
}

// A round heart that fills in when saved. The label says the state too, so it isn't color alone
function HeartButton({ saved, disabled, onPress }: { saved: boolean; disabled: boolean; onPress: () => void }) {
  const c = useColors();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected: saved, disabled }}
      accessibilityLabel={saved ? savedCopy.savedButton : savedCopy.save}
      style={[styles.heart, { borderColor: c.brand, backgroundColor: saved ? c.brand : 'transparent' }]}
    >
      <Icon name="heart" size={sizes.icon.large} color={saved ? c.onBrand : c.brand} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  heart: {
    width: layoutTokens.buttonHeight,
    height: layoutTokens.buttonHeight,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actions: {
    gap: space[8],
  },
  row: {
    flexDirection: 'row',
    gap: space[8],
  },
  cell: {
    flex: 1,
  },
});
