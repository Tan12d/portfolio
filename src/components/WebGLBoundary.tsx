"use client";
import { Component, type ReactNode } from "react";

/**
 * Wrap any WebGL piece with this. When the browser can't create a WebGL context (WebGL off,
 * blocklisted GPU, headless crawlers, too many live contexts) the renderer throws "Error creating
 * WebGL context"; without a boundary that took down the whole page area (app/error.tsx).
 * Renders `fallback` (default: nothing) instead, so the rest of the page keeps working.
 */
export default class WebGLBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
