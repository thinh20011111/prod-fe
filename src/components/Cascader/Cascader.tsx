import { Box, Button, Menu, MenuItem, Typography } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import React from 'react';
import { buttonColor, lineClamp } from 'src/constants/styles';
import { CSSProperties, makeStyles, useTheme } from '@mui/styles';
const useStyles = makeStyles((theme: any) => ({
  button: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    '&.MuiButton-root.MuiButton-outlined': {
      color: theme.palette.mode === 'dark' ? '#fff' : '#333',
      borderColor: theme.palette.mode === 'dark' ? '#fff' : '#333'
    },
    '&:hover': {
      borderColor: theme.palette.mode === 'dark' ? '#fff' : '#333',
      backgroundColor: 'transparent'
    }
  },
  textButton: {
    fontSize: '18px',
    textTransform: 'none',
    ...(lineClamp(1) as CSSProperties)
  },
  wrapperMenuItem: {
    display: 'flex',
    flexDirection: 'column'
  },
  menuItem: {
    display: 'flex',
    justifyContent: 'space-between !important'
  },
  textMenuItem: {
    fontSize: '15px',
    ...(lineClamp(1) as CSSProperties)
  }
}));
interface cascaderProps {
  data: any;
  selectedItems: any;
  setSelectedItems: React.Dispatch<any>;
  children: string;
  level: string;
  label: string;
  titleButton?: string;
  styleRoot?: any;
  styleButton?: any;
  styleTextButton?: any;
  styleMenu?: any;
  styleMenuItem?: any;
  styleWrapperMenuItem?: any;
}
export default function Cascader(props: cascaderProps) {
  const {
    data,
    selectedItems,
    setSelectedItems,
    children,
    level,
    label,
    titleButton,
    styleRoot,
    styleButton,
    styleTextButton,
    styleMenu,
    styleMenuItem,
    styleWrapperMenuItem
  } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  let timeoutId;
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const [newSelectedItems, setNewSelectedItems] =
    React.useState<any>(selectedItems);
  const handleItemClick = (item: any) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      if (item?.[level] <= newSelectedItems.length) {
        const _newSelectedItems = [...newSelectedItems].slice(
          0,
          item?.[level] - 1
        );
        setNewSelectedItems(() => [..._newSelectedItems, item]);
      } else {
        setNewSelectedItems((prev: any) => [...prev, item]);
      }
    }, 100);
  };
  const handleSubmit = () => {
    setSelectedItems(newSelectedItems);
    handleClose();
  };
  const handleMouseLeave = () => {
    clearTimeout(timeoutId);
  };
  return (
    <Box
      sx={{
        ...styleRoot
      }}
    >
      <Button
        variant="outlined"
        onClick={handleClick}
        endIcon={open ? <KeyboardArrowDownIcon /> : <KeyboardArrowUpIcon />}
        className={classes.button}
        sx={{ ...styleButton }}
      >
        <Typography className={classes.textButton} sx={{ ...styleTextButton }}>
          {selectedItems.length > 0
            ? selectedItems.map((item: any) => item?.[label]).join(' / ')
            : titleButton
            ? titleButton
            : 'Select your option'}
        </Typography>
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => {
          handleClose();
          setNewSelectedItems(selectedItems);
        }}
        sx={{ ...styleMenu }}
      >
        <Box display={'flex'}>
          <Box
            className={classes.wrapperMenuItem}
            style={{ ...styleWrapperMenuItem }}
          >
            {data?.map((option: any) => (
              <MenuItem
                key={option?.id}
                onMouseEnter={() => handleItemClick(option)}
                onMouseLeave={handleMouseLeave}
                onClick={handleSubmit}
                style={{
                  color:
                    newSelectedItems[0]?.id === option?.id
                      ? buttonColor.backgroundColor
                      : theme.palette.mode === 'dark'
                      ? '#fff'
                      : '#333',
                  ...styleMenuItem
                }}
                className={classes.menuItem}
              >
                <Typography className={classes.textMenuItem}>
                  {option?.[label]}
                </Typography>
                {option?.[children] ? <KeyboardArrowRightIcon /> : null}
              </MenuItem>
            ))}
          </Box>

          {newSelectedItems.map((item: any, index: number) => (
            <Box
              className={classes.wrapperMenuItem}
              style={{ ...styleWrapperMenuItem }}
              key={index}
            >
              {item?.[children]?.map((chil: any) => {
                return (
                  <MenuItem
                    key={chil?.id}
                    onMouseEnter={() => handleItemClick(chil)}
                    onMouseLeave={handleMouseLeave}
                    onClick={handleSubmit}
                    style={{
                      color:
                        newSelectedItems[index + 1]?.id === chil?.id
                          ? buttonColor.backgroundColor
                          : theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#333',
                      ...styleMenuItem
                    }}
                    className={classes.menuItem}
                  >
                    <Typography className={classes.textMenuItem}>
                      {chil?.[label]}
                    </Typography>
                    {chil?.[children] ? <KeyboardArrowRightIcon /> : null}
                  </MenuItem>
                );
              })}
            </Box>
          ))}
        </Box>
      </Menu>
    </Box>
  );
}
