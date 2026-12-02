import { useState } from 'react'
import { useReducedMotionPreference } from './useReducedMotion'

interface NavigatorExtended extends Navigator {
  deviceMemory?: number
  connection?: {
    saveData?: boolean
  }
}

function isLowEndDevice(): boolean {
  if (typeof navigator === 'undefined') {
    return true
  }
  const nav = navigator as NavigatorExtended
  if (nav.connection?.saveData) {
    return true
  }
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) {
    return true
  }
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) {
    return true
  }
  return false
}

function hasWebGLContext(): boolean {
  if (typeof document === 'undefined') {
    return false
  }
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!gl) {
      return false
    }
    const loseCtx = gl.getExtension('WEBGL_lose_context')
    loseCtx?.loseContext()
    return true
  } catch {
    return false
  }
}

interface DeviceProbe {
  ok: boolean
  reason: string | null
}

function evaluateDeviceCapability(): DeviceProbe {
  if (isLowEndDevice()) {
    return { ok: false, reason: 'Low-power profile detected — static graphic displayed.' }
  }
  if (!hasWebGLContext()) {
    return { ok: false, reason: 'WebGL unavailable — static graphic displayed.' }
  }
  return { ok: true, reason: null }
}

/**
 * Determine whether the interactive 3D hero scene should render instead of the static fallback.
 */
export function useWebGLSupport(): { canRender3D: boolean; reason: string | null } {
  const reducedMotion = useReducedMotionPreference()
  const [deviceProbe] = useState<DeviceProbe>(evaluateDeviceCapability)

  if (reducedMotion) {
    return {
      canRender3D: false,
      reason: 'Reduced motion active — static graphic displayed.',
    }
  }

  return {
    canRender3D: deviceProbe.ok,
    reason: deviceProbe.reason,
  }
}
