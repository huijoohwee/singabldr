import React from 'react'
import { hashScopedStringArraySignature, normalizeStringArrayForSignature } from '@/lib/hash/signature'

const EMPTY_STRING_ARRAY: string[] = []

export type StableStringArrayState = Readonly<{
  signature: string
  value: string[]
}>

export function useStableStringArray(scope: string, rawValue: unknown): StableStringArrayState {
  const signature = React.useMemo(
    () => hashScopedStringArraySignature(scope, rawValue),
    [rawValue, scope],
  )
  const snapshotRef = React.useRef<StableStringArrayState | null>(null)

  if (!snapshotRef.current || snapshotRef.current.signature !== signature) {
    const normalized = normalizeStringArrayForSignature(rawValue)
    snapshotRef.current = {
      signature,
      value: normalized.length > 0 ? normalized : EMPTY_STRING_ARRAY,
    }
  }

  return snapshotRef.current
}
