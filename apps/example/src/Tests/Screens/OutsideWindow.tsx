import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { ScreenStack, ScreenStackItem } from "react-native-screens";
import { Canvas, Fill, useCanvasRef } from "react-native-skia";

// A canvas on a screen held beneath another one, and so outside the window:
// the screen on top is green once the canvas has a frame ready, magenta until.
export const OutsideWindow = () => {
  const ref = useCanvasRef();
  const [isReady, setIsReady] = useState(false);
  useEffect(() => {
    let mounted = true;
    ref.current?.whenFrameReady().then(() => {
      if (mounted) {
        setIsReady(true);
      }
    });
    return () => {
      mounted = false;
    };
  }, [ref]);
  return (
    <ScreenStack style={StyleSheet.absoluteFill}>
      <ScreenStackItem
        screenId="beneath"
        activityState={2}
        headerConfig={{ hidden: true }}
        style={StyleSheet.absoluteFill}
      >
        <Canvas ref={ref} style={StyleSheet.absoluteFill}>
          <Fill color="red" />
        </Canvas>
      </ScreenStackItem>
      <ScreenStackItem
        screenId="above"
        activityState={2}
        headerConfig={{ hidden: true }}
        style={StyleSheet.absoluteFill}
      >
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: isReady ? "lime" : "magenta" },
          ]}
        />
      </ScreenStackItem>
    </ScreenStack>
  );
};
