import {
  Tooltip as ChakraTooltip,
  Portal,
  type TooltipRootProps,
} from "@chakra-ui/react";
import type { ReactNode, RefObject } from "react";

export function Tooltip({
  content,
  children,
  showArrow = true,
  portalled = true,
  portalRef,
  disabled,
  contentProps,
  ...rest
}: TooltipRootProps & {
  content: ReactNode;
  children: ReactNode;
  showArrow?: boolean;
  portalled?: boolean;
  portalRef?: RefObject<HTMLElement | null>;
  disabled?: boolean;
  contentProps?: ChakraTooltip.ContentProps;
}) {
  if (disabled) return children;

  return (
    <ChakraTooltip.Root {...rest}>
      <ChakraTooltip.Trigger asChild>{children}</ChakraTooltip.Trigger>
      <Portal disabled={!portalled} container={portalRef}>
        <ChakraTooltip.Positioner>
          <ChakraTooltip.Content {...contentProps}>
            {showArrow && (
              <ChakraTooltip.Arrow>
                <ChakraTooltip.ArrowTip />
              </ChakraTooltip.Arrow>
            )}
            {content}
          </ChakraTooltip.Content>
        </ChakraTooltip.Positioner>
      </Portal>
    </ChakraTooltip.Root>
  );
}
