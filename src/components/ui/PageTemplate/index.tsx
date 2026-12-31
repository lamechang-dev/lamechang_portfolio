import { useLayoutEffect } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import {
  LIGHT_THEME_PENDING,
  muiThemeType,
  THEME_BACKGROUND,
} from "src/context/ui/theme/index";
import { useGlobalValue } from "src/context/hooks";
import { CursorGlow } from "src/components/ui/CursorGlow";
import { useBodyBackgroundColor } from "src/lib/useBodyBackgroundColor";
import HeaderMenuBar from "src/components/ui/HeaderMenu";
import { isHeaderVisible } from "src/context/ui/header";

type PageTemplateProps = {
  children: React.ReactNode;
};

const PageTemplate: React.VFC<PageTemplateProps> = ({ children }) => {
  const themeType = useGlobalValue(muiThemeType);
  const { darkTheme, lightTheme } = useThemeValue();
  const theme = themeType === "light" ? lightTheme : darkTheme;
  const headerVisible = useGlobalValue(isHeaderVisible);

  useBodyBackgroundColor(theme.palette.background.default);

  useLayoutEffect(() => {
    if (themeType === "light") {
      document.documentElement.removeAttribute(LIGHT_THEME_PENDING);
    }
  }, [themeType]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CursorGlow isDark={themeType === "dark"} />
      {headerVisible && <HeaderMenuBar />}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </ThemeProvider>
  );
};

export default PageTemplate;

export const useThemeValue = () => {
  const commonTheme = createTheme({
    typography: {
      fontFamily: [
        "-apple-system",
        "BlinkMacSystemFont",
        '"Segoe UI"',
        "Roboto",
        '"Helvetica Neue"',
        "Arial",
        "sans-serif",
        '"Apple Color Emoji"',
        '"Segoe UI Emoji"',
        '"Segoe UI Symbol"',
      ].join(","),
    },
  });

  const lightTheme = createTheme({
    typography: {
      fontFamily: commonTheme.typography.fontFamily,
      allVariants: {
        color: "#16323d",
      },
    },
    palette: {
      mode: "light",
      background: {
        default: THEME_BACKGROUND.light,
      },
      primary: {
        main: "#16323d",
        contrastText: "#BCBA70",
      },
      secondary: {
        main: "#027FA3",
      },
      grey: {
        50: "#FFFFFF",
      },
    },
  });

  const darkTheme = createTheme({
    typography: {
      fontFamily: commonTheme.typography.fontFamily,
      allVariants: {
        color: "#FFFFFF",
      },
    },
    palette: {
      mode: "dark",
      background: {
        default: THEME_BACKGROUND.dark,
        paper: "#096c8b",
      },
      primary: {
        main: "#FFFFFF",
        contrastText: "#BCBA70",
      },
      secondary: {
        main: "#FFFFFF",
      },
      grey: {
        50: "#FFFFFF",
      },
    },
  });

  const completelyDarkTheme = createTheme({
    typography: {
      fontFamily: commonTheme.typography.fontFamily,
      allVariants: {
        color: "#FFFFFF",
      },
    },
    palette: {
      mode: "dark",
      background: {
        default: "#000",
        paper: "#000",
      },
      primary: {
        main: "#FFFFFF",
        contrastText: "#BCBA70",
      },
      secondary: {
        main: "#FFFFFF",
      },
      grey: {
        50: "#FFFFFF",
      },
    },
  });

  return { darkTheme, completelyDarkTheme, lightTheme };
};
