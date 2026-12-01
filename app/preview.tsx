import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { AnswerOption, type AnswerOptionState } from '@/components/AnswerOption';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Note } from '@/components/Note';
import { QuizProgress } from '@/components/QuizProgress';
import { Screen } from '@/components/Screen';
import { layout, radius, sizes, space, type } from '@/constants/tokens';
import { makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { previewCopy } from '@/data/appCopy';
import { quizQuestions } from '@/data/quiz';
import { nextSelection } from '@/hooks/useQuizAnswer';

// The four Getting started questions everyone answers, in the real quiz's order and wording
const previewQuestions = quizQuestions.filter((q) => q.section === 'start');

const topArt = require('@/assets/preview/top-light.png');
const TOP_RATIO = 509 / 300;
const footerArt = {
  light: require('@/assets/preview/footer-light.png'),
  dark: require('@/assets/preview/footer-dark.png'),
};
const FOOTER_RATIO = 849 / 392;

// Guest preview (Alyssa, Dec 1): Welcome promises "Try the quiz first", so people can answer the Getting
// started questions without an account. Answers stay in this screen's memory only and are never saved;
// the screen says so up front and again at the end (CLAUDE.md: the guest screen says plainly what isn't saved).
// Local data only, so there is no loading or error state
export default function PreviewScreen() {
  const styles = useStyles();
  const c = useColors();
  const { g, scheme } = useTheme();
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});

  if (index >= previewQuestions.length) {
    // Dec 1 design from Alyssa: the Welcome page color, her sun arc top right (light only) and the hills along
    // the bottom, cut from her mockups
    return (
      <Screen compact bleedBottom background={g.welcomePage}>
        {scheme === 'light' ? <Image source={topArt} style={styles.topArt} contentFit="cover" accessible={false} accessibilityLabel="" /> : <View style={styles.topSpace} />}
        <View style={styles.done}>
          <View style={[styles.doneIcon, { backgroundColor: scheme === 'light' ? c.brand : c.success }]}>
            <Icon name="check" size={sizes.icon.large} color={scheme === 'light' ? c.onBrand : c.background} />
          </View>
          <Text style={[styles.doneTitle, scheme === 'dark' && styles.doneTextDark]} accessibilityRole="header">
            {previewCopy.doneTitle}
          </Text>
          <Text style={[styles.doneBody, scheme === 'dark' && styles.doneTextDark]}>{previewCopy.doneBody}</Text>
          <View style={[styles.notSaved, { backgroundColor: scheme === 'light' ? c.alertSurface : c.infoSurface }]}>
            <Icon name="info" size={sizes.icon.medium} color={scheme === 'light' ? c.highlight : c.info} />
            <Text style={styles.notSavedText}>{previewCopy.doneNotSaved}</Text>
          </View>
          <View style={styles.doneActions}>
            <Button label={previewCopy.createAccount} lightColors onPress={() => router.replace('/create-account')} />
            <Button label={previewCopy.signIn} style="secondary" onPress={() => router.replace('/sign-in')} />
            <Button label={previewCopy.backToWelcome} style="ghost" onPress={() => router.replace('/')} />
          </View>
        </View>
        <Image source={footerArt[scheme]} style={styles.footerArt} contentFit="cover" contentPosition="right bottom" accessible={false} accessibilityLabel="" />
      </Screen>
    );
  }

  const question = previewQuestions[index];
  const selected = answers[question.id] ?? [];
  const isSingle = question.selectionMode === 'single';
  const atLimit = question.maxSelections !== undefined && selected.length >= question.maxSelections;
  const canContinue = selected.length > 0 || question.optional === true;

  function optionState(optionId: string): AnswerOptionState {
    if (selected.includes(optionId)) return 'selected';
    return atLimit ? 'disabled' : 'default';
  }

  function toggle(optionId: string) {
    setAnswers((all) => ({
      ...all,
      [question.id]: nextSelection(selected, optionId, question.selectionMode, question.exclusiveOptionId, question.maxSelections),
    }));
  }

  const footer = (
    <View style={styles.actions}>
      <View style={styles.actionBack}>
        <Button label={previewCopy.back} style="secondary" onPress={() => (index === 0 ? router.replace('/') : setIndex(index - 1))} />
      </View>
      <View style={styles.actionNext}>
        <Button label={question.nextLabel} state={canContinue ? undefined : 'disabled'} onPress={() => setIndex(index + 1)} />
      </View>
    </View>
  );

  return (
    <Screen compact footer={footer} footerDivider={false}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.replace('/')} accessibilityRole="button" accessibilityLabel={previewCopy.exit} style={styles.exit}>
          <Icon name="back" size={sizes.icon.large} color={c.ink} />
          <Text style={styles.exitLabel}>{previewCopy.exit}</Text>
        </Pressable>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{previewCopy.badge}</Text>
        </View>
      </View>

      <QuizProgress label={question.progress} current={question.step} total={question.total} />

      <View style={styles.header}>
        <Text style={styles.prompt} accessibilityRole="header">
          {question.prompt}
        </Text>
        <Text style={styles.helper}>{question.helper}</Text>
      </View>

      <View style={styles.options} accessibilityRole={isSingle ? 'radiogroup' : undefined}>
        {question.options.map((option) => (
          <AnswerOption
            key={option.id}
            look="pill"
            label={option.label}
            indicator={isSingle ? 'radio' : 'checkbox'}
            state={optionState(option.id)}
            onPress={() => toggle(option.id)}
          />
        ))}
      </View>

      {index === 0 ? <Note text={previewCopy.notSavedNote} /> : question.note ? <Note text={question.note} /> : null}
    </Screen>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  exit: {
    minHeight: layout.minTouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[4],
    marginLeft: -space[4],
  },
  exitLabel: {
    ...type.label,
    color: c.ink,
  },
  badge: {
    paddingHorizontal: space[12],
    paddingVertical: space[4],
    borderRadius: radius.pill,
    backgroundColor: c.infoSurface,
  },
  badgeText: {
    ...type.caption,
    fontWeight: '600',
    color: c.info,
  },
  header: {
    gap: space[4],
  },
  prompt: {
    ...type.display,
    color: c.ink,
  },
  helper: {
    ...type.body,
    color: c.inkMuted,
  },
  options: {
    gap: space[8],
  },
  actions: {
    flexDirection: 'row',
    gap: space[12],
  },
  actionBack: {
    flex: 1,
  },
  actionNext: {
    flex: 2,
  },
  topArt: {
    alignSelf: 'flex-end',
    width: '60%',
    aspectRatio: TOP_RATIO,
    marginRight: -layout.screenEdge,
    marginTop: -space[24],
  },
  topSpace: {
    height: space[48] * 2,
  },
  done: {
    gap: space[16],
  },
  doneIcon: {
    width: space[48],
    height: space[48],
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneTitle: {
    ...type.display,
    color: c.brand,
  },
  doneBody: {
    ...type.body,
    color: c.inkMuted,
  },
  // On the dark green page the design uses cream text
  doneTextDark: {
    color: c.ink,
  },
  footerArt: {
    marginTop: 'auto',
    marginHorizontal: -layout.screenEdge,
    marginBottom: -space[8],
    aspectRatio: FOOTER_RATIO,
  },
  notSaved: {
    flexDirection: 'row',
    gap: space[8],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
  },
  notSavedText: {
    ...type.body,
    flex: 1,
    color: c.ink,
  },
  doneActions: {
    gap: space[12],
  },
}));
