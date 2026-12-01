import { useRouter, type Href } from 'expo-router';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Icon, type IconName } from '@/components/Icon';
import { layout, radius, sizes, space, stroke, type } from '@/constants/tokens';
import { makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { notificationsMenuCopy } from '@/data/profileCopy';
import { partnerWorkshops } from '@/data/partnerContent';
import { useAuth } from '@/hooks/useAuth';
import { loadSettings } from '@/lib/profile';
import { listSavedResults } from '@/lib/savedResults';
import { listSubmissions } from '@/lib/submissions';

type Item = { key: string; icon: IconName; title: string; detail: string; href: Href; partner?: boolean };

const MenuContext = createContext<{ open: () => void }>({ open: () => {} });

// Every bell in the app opens this dropdown (Alyssa, Dec 1) instead of the settings page.
// It lists only real things: what happened to products they added, their latest saved result,
// and the next partner workshop (labeled Partner). Settings sit at the bottom
export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const open = useCallback(() => setVisible(true), []);
  const value = useMemo(() => ({ open }), [open]);
  return (
    <MenuContext.Provider value={value}>
      <View style={StyleSheet.absoluteFill}>
        {children}
        {visible ? <NotificationsPanel onClose={() => setVisible(false)} /> : null}
      </View>
    </MenuContext.Provider>
  );
}

export function useNotificationsMenu() {
  return useContext(MenuContext);
}

function NotificationsPanel({ onClose }: { onClose: () => void }) {
  const styles = useStyles();
  const c = useColors();
  const { g } = useTheme();
  const router = useRouter();
  const { session } = useAuth();
  const [items, setItems] = useState<Item[] | null>(null);

  useEffect(() => {
    let live = true;
    async function load() {
      const next: Item[] = [];
      // Profile › Notifications decides what shows: Guidance updates (0), Saved item reminders (1),
      // Partner Highlights (2). Signed out, everything uses the defaults
      const choices = session ? await loadSettings('notifications', session.user.id) : [true, true, true, false];
      if (session) {
        const [subs, saved] = await Promise.all([listSubmissions(session.user.id), listSavedResults(session.user.id)]);
        if (subs.ok && choices[0]) {
          subs.submissions
            .filter((s) => s.status !== 'pending')
            .slice(0, 2)
            .forEach((s) =>
              next.push({
                key: `sub-${s.id}`,
                icon: s.status === 'approved' ? 'check' : 'info',
                title: notificationsMenuCopy.submission(s.productName, s.status === 'approved'),
                detail: notificationsMenuCopy.submissionDetail,
                href: '/profile/products',
              }),
            );
        }
        if (saved.ok && saved.results[0] && choices[1]) {
          next.push({
            key: `res-${saved.results[0].id}`,
            icon: 'saved',
            title: notificationsMenuCopy.result(saved.results[0].name),
            detail: notificationsMenuCopy.resultDetail,
            href: `/saved/${saved.results[0].id}`,
          });
        }
      }
      // The first workshop in the partner file is the next live one
      const workshop = partnerWorkshops[0];
      if (workshop && choices[2]) {
        next.push({ key: `ws-${workshop.id}`, icon: 'play', title: workshop.title, detail: workshop.meta, href: '/shop', partner: true });
      }
      if (live) setItems(next);
    }
    load();
    return () => {
      live = false;
    };
  }, [session]);

  function go(href: Href) {
    onClose();
    router.push(href);
  }

  return (
    <View style={StyleSheet.absoluteFill}>
      <Pressable style={[StyleSheet.absoluteFill, styles.scrim]} onPress={onClose} accessibilityRole="button" accessibilityLabel={notificationsMenuCopy.close} />
      <View style={[styles.panel, { boxShadow: g.shadowPaper }]} accessibilityViewIsModal accessibilityLabel={notificationsMenuCopy.title}>
        <View style={styles.head}>
          <Text style={styles.title} accessibilityRole="header">
            {notificationsMenuCopy.title}
          </Text>
          <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel={notificationsMenuCopy.close} style={styles.close}>
            <Icon name="close" size={sizes.icon.medium} color={c.ink} />
          </Pressable>
        </View>
        {items === null ? (
          <Text style={styles.detail}>{notificationsMenuCopy.loading}</Text>
        ) : items.length === 0 ? (
          <Text style={styles.detail}>{notificationsMenuCopy.empty}</Text>
        ) : (
          items.map((item, i) => (
            <Pressable
              key={item.key}
              onPress={() => go(item.href)}
              accessibilityRole="button"
              accessibilityLabel={`${item.partner ? `${notificationsMenuCopy.partner}. ` : ''}${item.title}. ${item.detail}`}
              style={[styles.item, i > 0 && styles.itemDivider]}
            >
              <View style={[styles.icon, { backgroundColor: item.partner ? c.partnerSurface : [g.green, g.clay, g.waveBlue][i % 3] }]}>
                <Icon name={item.icon} size={sizes.icon.medium} color={item.partner ? c.partner : c.ink} />
              </View>
              <View style={styles.text}>
                {item.partner ? <Text style={styles.partner}>{notificationsMenuCopy.partner}</Text> : null}
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.detail}>{item.detail}</Text>
              </View>
            </Pressable>
          ))
        )}
        <Pressable onPress={() => go('/profile/notifications')} accessibilityRole="link" accessibilityLabel={notificationsMenuCopy.settings} style={styles.settings}>
          <Icon name="sliders" size={sizes.icon.medium} color={c.accent} />
          <Text style={styles.settingsText}>{notificationsMenuCopy.settings}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  scrim: {
    backgroundColor: c.scrim,
  },
  panel: {
    position: 'absolute',
    top: space[48] + space[24],
    right: space[12],
    left: space[48],
    maxWidth: space[48] * 8,
    alignSelf: 'flex-end',
    padding: layout.insideComponent,
    gap: space[4],
    borderRadius: radius.medium,
    borderTopRightRadius: space[4],
    backgroundColor: c.surface,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    ...type.title,
    fontFamily: type.heading.fontFamily,
    color: c.ink,
  },
  close: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  item: {
    flexDirection: 'row',
    gap: space[12],
    paddingVertical: space[12],
  },
  itemDivider: {
    borderTopWidth: stroke.default,
    borderTopColor: c.border,
  },
  icon: {
    width: space[32] + space[8],
    height: space[32] + space[8],
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: space[4],
  },
  partner: {
    ...type.caption,
    fontWeight: '700',
    color: c.partner,
  },
  itemTitle: {
    ...type.label,
    color: c.ink,
  },
  detail: {
    ...type.caption,
    color: c.inkMuted,
  },
  settings: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[8],
    minHeight: layout.minTouchTarget,
    marginTop: space[4],
  },
  settingsText: {
    ...type.label,
    color: c.accent,
  },
}));
