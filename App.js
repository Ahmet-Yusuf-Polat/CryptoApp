import 'react-native-gesture-handler';
import React from 'react';
import { Provider as PaperProvider, DefaultTheme } from 'react-native-paper';
import { COLORS } from './src/constants/theme';
import AppNavigator from './src/navigation/AppNavigator';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Text } from 'react-native'; 
if (__DEV__ && !global.__RAW_TEXT_DETECTOR_INSTALLED__) {
  global.__RAW_TEXT_DETECTOR_INSTALLED__ = true;

  const origCreateElement = React.createElement;

  const isTextComponent = (type) => {
    if (!type) return false;
    if (type === Text) return true;
    const name =
      typeof type === 'function'
        ? (type.displayName || type.name || '')
        : String(type);
    return name === 'Text' || name.includes('Text');
  };

  const flatten = (arr) => {
    const out = [];
    (function walk(a) {
      if (!a) return;
      a.forEach?.((c) => {
        if (Array.isArray(c)) walk(c);
        else out.push(c);
      });
    })(arr);
    return out;
  };

  React.createElement = function (type, props, ...children) {
    try {
      if (!isTextComponent(type) && children && children.length) {
        for (const child of flatten(children)) {
          if (typeof child === 'string') {
            const compName =
              typeof type === 'function'
                ? (type.displayName || type.name || 'AnonymousComponent')
                : String(type);
            console.error(
              `[RAW TEXT] <${compName}> içinde <Text> sarmalanmamış string bulundu:`,
              JSON.stringify(child)
            );
          }
        }
      }
    } catch (_) {
    }
    return origCreateElement(type, props, ...children);
  };
}

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.primary,
    background: COLORS.background,
    surface: COLORS.surface,
    text: COLORS.textPrimary,
  },
};

function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider theme={theme}>
        <AppNavigator />
      </PaperProvider>
    </GestureHandlerRootView>
  );
}

export default App;
