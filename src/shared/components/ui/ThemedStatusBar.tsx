import React from 'react'
import { StatusBar, type StatusBarProps, useColorScheme } from 'react-native'
import { useTheme } from '@/shared/theme'

export type ThemedStatusBarProps = StatusBarProps

/**
 * Status bar styled from app theme and resolved light/dark (includes `mode === 'system'`).
 *
 * Only `barStyle` is set. React Native 0.87 removed `backgroundColor` and
 * `translucent` from `StatusBar`: Android now draws edge-to-edge always, so the
 * bar has no background of its own to colour — what shows behind it is whatever
 * the screen paints there. `ScreenWrapper` already paints it, via the themed
 * background on its `SafeAreaView`, so the visible result is unchanged.
 *
 * @see https://reactnavigation.org/docs/status-bar
 */
export function ThemedStatusBar({ barStyle, ...rest }: ThemedStatusBarProps) {
  const { mode } = useTheme()
  const systemScheme = useColorScheme()
  const isDark =
    mode === 'dark' || (mode === 'system' && systemScheme === 'dark')

  return (
    <StatusBar
      {...rest}
      barStyle={barStyle ?? (isDark ? 'light-content' : 'dark-content')}
    />
  )
}
