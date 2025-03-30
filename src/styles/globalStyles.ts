// src/style/globalStyles.ts
import { StyleSheet } from 'react-native';
import colors from './colors';
import fonts from './fonts';

const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  titleText: {
    fontSize: fonts.size.xl,
    fontFamily: fonts.family.bold,
    color: colors.textPrimary,
  },
  subtitleText: {
    fontSize: fonts.size.md,
    fontFamily: fonts.family.regular,
    color: colors.textSecondary,
  },
});

export default globalStyles;
