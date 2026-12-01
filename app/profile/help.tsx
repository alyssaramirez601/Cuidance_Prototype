import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Appear } from '@/components/Appear';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { NavHeader } from '@/components/NavHeader';
import { Screen } from '@/components/Screen';
import { layout, radius, sizes, space, type } from '@/constants/tokens';
import { makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { helpCopy } from '@/data/profileCopy';

// Help and support (Dec 1). The topics are the Admin Web's Account Support request types. Each one opens
// to a short answer and the setting that solves it. Local copy only, so it has no loading or error state
export default function HelpScreen() {
  const styles = useStyles();
  const c = useColors();
  const { g } = useTheme();
  const router = useRouter();
  const [open, setOpen] = useState<string | null>(null);

  return (
    <Screen>
      {/* No bar title: the page heading below already says it (Dec 1 navigation pass) */}
      <NavHeader backLabel="Profile" backTo="/profile" />
      <Appear style={styles.intro}>
        <Text style={styles.heading} accessibilityRole="header">
          {helpCopy.title}
        </Text>
        <Text style={styles.caption}>{helpCopy.intro}</Text>
      </Appear>

      <View style={styles.list}>
        {helpCopy.topics.map((t) => {
          const isOpen = open === t.id;
          return (
            <View key={t.id} style={[styles.card, { boxShadow: g.shadowLift }]}>
              <Pressable
                onPress={() => setOpen(isOpen ? null : t.id)}
                accessibilityRole="button"
                accessibilityState={{ expanded: isOpen }}
                accessibilityLabel={t.title}
                style={styles.head}
              >
                <Text style={styles.title}>{t.title}</Text>
                <Icon name={isOpen ? 'close' : 'chevron'} size={sizes.icon.medium} color={c.inkMuted} />
              </Pressable>
              {isOpen ? (
                <View style={styles.body}>
                  <Text style={styles.text}>{t.body}</Text>
                  <Button label={t.action} style="secondary" onPress={() => router.push(t.to as Href)} />
                </View>
              ) : null}
            </View>
          );
        })}
      </View>

      {/* Dec 1 (Alyssa): a direct way to reach the team, opening the phone's mail app */}
      <View style={[styles.emailCard, { boxShadow: g.shadowLift }]}>
        <Text style={styles.caption}>{helpCopy.stillNeed}</Text>
        <Button
          label={helpCopy.emailLabel}
          onPress={() => Linking.openURL(`mailto:${helpCopy.email}?subject=${encodeURIComponent(helpCopy.emailSubject)}`)}
        />
      </View>
    </Screen>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  emailCard: {
    gap: space[12],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    backgroundColor: c.surface,
  },
  intro: {
    gap: space[8],
  },
  heading: {
    ...type.heading,
    color: c.brand,
  },
  list: {
    gap: space[12],
  },
  card: {
    borderRadius: radius.medium,
    backgroundColor: c.surface,
    paddingHorizontal: layout.insideComponent,
  },
  head: {
    minHeight: layout.minTouchTarget + space[12],
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
  },
  title: {
    flex: 1,
    ...type.label,
    color: c.ink,
  },
  body: {
    gap: space[12],
    paddingBottom: layout.insideComponent,
  },
  text: {
    ...type.body,
    color: c.ink,
  },
  caption: {
    ...type.caption,
    color: c.inkMuted,
  },
}));
