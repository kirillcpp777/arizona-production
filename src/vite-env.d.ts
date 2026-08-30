declare module "@mael-667/liquid-glass-react" {
  import * as React from "react"

  export function LiquidGlassProvider({ children }: { children: React.ReactNode }): React.ReactElement

  export function LiquidGlass(props: {
    as?: keyof React.JSX.IntrinsicElements
    children?: React.ReactNode
    className?: string
    hoverable?: boolean
    dynamic?: boolean
    large?: boolean
    [key: string]: unknown
  }): React.ReactElement

  export function Tint(props: {
    as?: keyof React.JSX.IntrinsicElements
    children?: React.ReactNode
    hue: string
    [key: string]: unknown
  }): React.ReactElement
}
