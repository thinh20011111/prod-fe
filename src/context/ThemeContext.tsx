import { PaletteMode, useMediaQuery } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import React from 'react';
import { useSelector } from 'react-redux';

export const ColorModeContext = React.createContext({
  toggleColorMode: (themeSetting: string) => {}
});

const getDesignTokens = (mode: PaletteMode) => ({
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          // palette values for light mode
          divider: '#ced0d4',
          background: {
            default: '#f1f2f5',
            hover: '#fcfcfc',
            primary: '#fff',
            secondary: '#f0f2f5',
            input: '#f0f2f5',
            custom: '#e7f3ff',
            backgroundShortCut: 'rgba(255,255,255,0.97)',
            modalBackdrop: 'rgba(255,255,255,0.6)',
            selected: '#f1f1f1',
            rgba: 'rgba(0,0,0,0.04)',
            hoverButtonSearch: '#F0F2F5'
          },
          text: {
            primary: '#050505',
            secondary: '#666666',
            custom: '#7165E0',
            blur: 'rgba(0,0,0,.54)',
            customColor: '#333',
            social: '#7165E0'
          },
          button: {
            default: { background: '#fff', hover: '#ebebeb' },
            primary: { background: '#eaeaea', hover: '#d4d6dc' },
            secondary: { background: '#eef0f5', hover: '#d0d2d7' },
            custom: {
              background: '#E4E6EB',
              hover : '#e5f0f4',
              color: '#7165E0',
              hoverSolid: '#7d72df'
            },
            inherit: {
              background: '#eaeaea',
              hover: '#d4d6dc'
            }
          },
          scrollY: { color: '#bdbdbd', background: '#f1f1f1' },
          border: {
            solid: '1px solid #494949',
            light: '1px solid #d2d2d2',
            invisible: '1px solid #f6f6f6'
          },
          boxShadow: {
            primary: '0 1px 2px rgba(0, 0, 0, 0.2)',
            secondary: '0px 0px 8px rgba(0, 0, 0, 0.2)'
          },
          anTd: {
            primary: '#fff'
          },
          borderColor: {
            color: '1px solid rgba(0,0,0,0.1)'
          }
        }
      : {
          // palette values for dark mode
          divider: '#3e4042',
          background: {
            default: '#121212',
            hover: '#515354',
            primary: '#242526',
            secondary: '#3a3b3c',
            input: '#3a3b3c',
            custom: '#3c4044',
            backgroundShortCut: 'rgba(40,40,40,0.97)',
            modalBackdrop: 'rgba(40,40,40,0.4)',
            selected: '#424242',
            rgba: 'rgba(255,255,255,0.04)',
            hoverButtonSearch: '#3A3B3C'
          },
          text: {
            primary: '#e4e6eb',
            secondary: '#b8b8b8',
            custom: '#516f98',
            blur: 'rgba(255,255,255,.54)',
            customColor: '#fff',
            social: '#7165E0'
          },
          button: {
            default: { background: '#242526', hover: '#454545' },
            primary: { background: '#2a2a2a', hover: '#575758' },
            secondary: { background: '#3a3b3c', hover: '#d0d2d7' },
            custom: {
              background: '#2a2c2f',
              hover: '#424648',
              color: '#cedbeb',
              hoverSolid: '#424648'
            },
            inherit: {
              background: '#7a7a7a',
              hover: '#808080'
            }
          },
          scrollY: { color: '#555555', background: '#2d2d2d' },
          border: {
            solid: '1px solid #5f5f5f',
            light: '1px solid #4b4b4b',
            invisible: '1px solid #4F4F4F'
          },
          boxShadow: {
            primary: '0 1px 2px rgba(255, 255, 255, 0.348)',
            secondary: '0px 0px 4px rgba(255, 255, 255, 0.348)'
          },
          anTd: {
            primary: '#383838'
          },
          borderColor: {
            color: '1px solid rgba(240, 248, 255, 0.5 )'
          }
        })
  },
  typography: {
    fontFamily: 'Segoe UI, Roboto, Roboto, Tahoma, Geneva, Verdana, sans-serif'
  },
  components: {
    MuiTypography: {
      defaultProps: {
        fontFamily:
          'Segoe UI, Roboto, Roboto, Tahoma, Geneva, Verdana, sans-serif'
      }
    },
    MuiButton: {
      styleOverrides: {
        contained: {
          fontFamily:
            'Segoe UI, Roboto, Roboto, Tahoma, Geneva, Verdana, sans-serif'
        }
        // same for other variants
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        input: {
          fontFamily:
            'Segoe UI, Roboto, Roboto, Tahoma, Geneva, Verdana, sans-serif'
        }
      }
    }
  }
});
const ThemeContextProvider = ({ children }) => {
  let themeLocal = localStorage.getItem('darkThemeUser');
  const token: any = localStorage.getItem('token');
  const themeDisplay = useSelector(
    (state: any) => state.meReducer?.info?.theme
  );

  const [mode, setMode] = React.useState<any>(
    themeLocal === 'undefined' || !token ? 'light' : themeLocal
  );
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  const colorMode = React.useMemo(
    () => ({
      toggleColorMode: (themeSetting: string) => {
        setMode(
          themeSetting === 'system'
            ? prefersDarkMode
              ? 'dark'
              : 'light'
            : themeSetting
        );
      }
    }),
    [prefersDarkMode, themeLocal, themeDisplay]
  );

  const theme = React.useMemo(
    () => createTheme(getDesignTokens(mode === 'system' ? 'light' : mode)),
    [mode]
  );
  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ColorModeContext.Provider>
  );
};

export default ThemeContextProvider;
