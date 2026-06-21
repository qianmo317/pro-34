import { Theme } from '@mui/material/styles';
import { colors } from './colors';

export const components = (theme: Theme) => ({
  MuiCssBaseline: {
    styleOverrides: {
      body: {
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
        scrollbarWidth: 'thin',
        scrollbarColor: `${colors.gold[500]} ${colors.dark[800]}`,
      },
      '*::-webkit-scrollbar': {
        width: '8px',
        height: '8px',
      },
      '*::-webkit-scrollbar-track': {
        background: colors.dark[800],
      },
      '*::-webkit-scrollbar-thumb': {
        background: `linear-gradient(180deg, ${colors.gold[400]}, ${colors.gold[600]})`,
        borderRadius: '4px',
      },
      '*::-webkit-scrollbar-thumb:hover': {
        background: `linear-gradient(180deg, ${colors.gold[300]}, ${colors.gold[500]})`,
      },
    },
  },
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: '8px',
        padding: '10px 24px',
        transition: 'all 0.3s ease',
      },
    },
    variants: [
      {
        props: { variant: 'gold' },
        style: {
          background: `linear-gradient(135deg, ${colors.gold[400]} 0%, ${colors.gold[500]} 50%, ${colors.gold[600]} 100%)`,
          color: colors.dark[900],
          fontWeight: 600,
          boxShadow: `0 4px 15px rgba(212, 175, 55, 0.3)`,
          '&:hover': {
            background: `linear-gradient(135deg, ${colors.gold[300]} 0%, ${colors.gold[400]} 50%, ${colors.gold[500]} 100%)`,
            boxShadow: `0 6px 20px rgba(212, 175, 55, 0.4)`,
            transform: 'translateY(-1px)',
          },
        },
      },
      {
        props: { variant: 'gold-outlined' },
        style: {
          border: `2px solid ${colors.gold[500]}`,
          color: colors.gold[400],
          background: 'transparent',
          '&:hover': {
            border: `2px solid ${colors.gold[400]}`,
            backgroundColor: 'rgba(212, 175, 55, 0.08)',
          },
        },
      },
    ],
  },
  MuiCard: {
    styleOverrides: {
      root: {
        background: `linear-gradient(145deg, ${colors.dark[700]} 0%, ${colors.dark[800]} 100%)`,
        border: `1px solid ${colors.gold[700]}`,
        borderRadius: '12px',
        boxShadow: `0 4px 20px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(212, 175, 55, 0.1)`,
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: `0 8px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(212, 175, 55, 0.1), inset 0 1px 0 rgba(212, 175, 55, 0.15)`,
        },
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          backgroundColor: 'rgba(26, 26, 26, 0.6)',
          '& fieldset': {
            borderColor: colors.gold[700],
            transition: 'all 0.3s ease',
          },
          '&:hover fieldset': {
            borderColor: colors.gold[500],
          },
          '&.Mui-focused fieldset': {
            borderColor: colors.gold[400],
            borderWidth: '2px',
          },
        },
        '& .MuiInputLabel-root': {
          color: colors.gold[300],
          '&.Mui-focused': {
            color: colors.gold[400],
          },
        },
        '& .MuiInputBase-input': {
          color: colors.ivory,
        },
      },
    },
  },
  MuiSelect: {
    styleOverrides: {
      root: {
        backgroundColor: 'rgba(26, 26, 26, 0.6)',
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: colors.gold[700],
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: colors.gold[500],
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: colors.gold[400],
          borderWidth: '2px',
        },
      },
    },
  },
  MuiMenuItem: {
    styleOverrides: {
      root: {
        color: colors.ivory,
        backgroundColor: colors.dark[700],
        '&:hover': {
          backgroundColor: 'rgba(212, 175, 55, 0.15)',
        },
        '&.Mui-selected': {
          backgroundColor: 'rgba(212, 175, 55, 0.2)',
          '&:hover': {
            backgroundColor: 'rgba(212, 175, 55, 0.25)',
          },
        },
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        border: `1px solid ${colors.gold[600]}`,
        borderRadius: '16px',
      },
    },
    variants: [
      {
        props: { color: 'vacant' },
        style: {
          backgroundColor: 'rgba(15, 81, 50, 0.3)',
          borderColor: colors.emerald,
          color: '#4ADE80',
        },
      },
      {
        props: { color: 'occupied' },
        style: {
          backgroundColor: 'rgba(122, 31, 31, 0.3)',
          borderColor: colors.crimson,
          color: '#F87171',
        },
      },
      {
        props: { color: 'reserved' },
        style: {
          backgroundColor: 'rgba(184, 134, 11, 0.3)',
          borderColor: colors.gold[500],
          color: colors.gold[300],
        },
      },
      {
        props: { color: 'maintenance' },
        style: {
          backgroundColor: 'rgba(85, 85, 85, 0.3)',
          borderColor: colors.dark[300],
          color: colors.dark[100],
        },
      },
      {
        props: { color: 'cleaning' },
        style: {
          backgroundColor: 'rgba(30, 77, 107, 0.3)',
          borderColor: colors.sky,
          color: '#7DD3FC',
        },
      },
    ],
  },
  MuiDialog: {
    styleOverrides: {
      paper: {
        background: `linear-gradient(145deg, ${colors.dark[700]} 0%, ${colors.dark[800]} 100%)`,
        border: `1px solid ${colors.gold[600]}`,
        borderRadius: '16px',
        boxShadow: `0 20px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(212, 175, 55, 0.1)`,
      },
    },
  },
  MuiDialogTitle: {
    styleOverrides: {
      root: {
        fontFamily: '"Cinzel", serif',
        color: colors.gold[300],
        borderBottom: `1px solid ${colors.gold[700]}`,
        paddingBottom: '16px',
      },
    },
  },
  MuiDivider: {
    styleOverrides: {
      root: {
        borderColor: colors.gold[700],
        backgroundColor: colors.gold[700],
      },
    },
  },
  MuiTab: {
    styleOverrides: {
      root: {
        fontFamily: '"Cinzel", serif',
        fontSize: '0.9rem',
        color: colors.gold[300],
        letterSpacing: '0.05em',
        '&.Mui-selected': {
          color: colors.gold[400],
        },
      },
    },
  },
  MuiTabs: {
    styleOverrides: {
      indicator: {
        background: `linear-gradient(90deg, ${colors.gold[400]}, ${colors.gold[600]})`,
        height: '3px',
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        background: `linear-gradient(145deg, ${colors.dark[700]} 0%, ${colors.dark[800]} 100%)`,
        color: colors.ivory,
      },
    },
  },
  MuiTable: {
    styleOverrides: {
      root: {
        '& .MuiTableHead-root': {
          '& .MuiTableCell-head': {
            fontFamily: '"Cinzel", serif',
            color: colors.gold[300],
            backgroundColor: 'rgba(212, 175, 55, 0.08)',
            borderBottom: `2px solid ${colors.gold[600]}`,
            fontWeight: 600,
          },
        },
        '& .MuiTableCell-body': {
          borderBottom: `1px solid rgba(212, 175, 55, 0.15)`,
          color: colors.ivory,
        },
        '& .MuiTableRow-hover:hover': {
          backgroundColor: 'rgba(212, 175, 55, 0.05)',
        },
      },
    },
  },
  MuiList: {
    styleOverrides: {
      root: {
        '& .MuiListItem-root': {
          '&:hover': {
            backgroundColor: 'rgba(212, 175, 55, 0.08)',
          },
        },
      },
    },
  },
  MuiListItemButton: {
    styleOverrides: {
      root: {
        borderRadius: '8px',
        margin: '4px 8px',
        '&.Mui-selected': {
          backgroundColor: 'rgba(212, 175, 55, 0.15)',
          color: colors.gold[300],
          '&:hover': {
            backgroundColor: 'rgba(212, 175, 55, 0.2)',
          },
          '& .MuiListItemIcon-root': {
            color: colors.gold[400],
          },
        },
      },
    },
  },
});
