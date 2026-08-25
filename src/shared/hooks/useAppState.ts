// src/app/hooks/useAppState.ts
import { useEffect, useState } from 'react'
import { AppState, type AppStateStatus } from 'react-native'

export function useAppState() {
  // RN 0.87 расширил тип currentState до `string | null | undefined`:
  // до первого события состояние может быть ещё не известно, и «unknown» —
  // то самое значение, которое AppStateStatus держит для этого случая.
  const [appState, setAppState] = useState<AppStateStatus>(
    (AppState.currentState as AppStateStatus | null | undefined) ?? 'unknown',
  )

  useEffect(() => {
    const sub = AppState.addEventListener('change', setAppState)
    return () => sub.remove()
  }, [])

  return {
    appState,
    isActive: appState === 'active',
    isBackground: appState === 'background',
    isInactive: appState === 'inactive',
  }
}
