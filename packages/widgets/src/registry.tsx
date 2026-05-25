import { createElement, type ComponentType, type ReactNode } from "react";

export type WidgetComponent<Props extends object = Record<string, unknown>> = ComponentType<Props>;

export type WidgetRegistration<Props extends object = Record<string, unknown>> = {
  readonly component: WidgetComponent<Props>;
  readonly validate?: (props: unknown) => props is Props;
};

export type WidgetRegistry = ReadonlyMap<string, WidgetRegistration>;

export function createWidgetRegistry(entries: Record<string, WidgetRegistration>): WidgetRegistry {
  return new Map(Object.entries(entries));
}

export type RenderWidgetInput = {
  readonly registry: WidgetRegistry;
  readonly component: string;
  readonly props: unknown;
  readonly fallback?: ReactNode;
};

export function renderRegisteredWidget(input: RenderWidgetInput): ReactNode {
  const registration = input.registry.get(input.component);
  if (!registration) {
    return input.fallback ?? createElement("div", { role: "note" }, `Unsupported widget: ${input.component}`);
  }

  if (registration.validate && !registration.validate(input.props)) {
    return input.fallback ?? createElement("div", { role: "alert" }, `Invalid props for widget: ${input.component}`);
  }

  return createElement(registration.component as ComponentType<Record<string, unknown>>, input.props as Record<string, unknown>);
}
