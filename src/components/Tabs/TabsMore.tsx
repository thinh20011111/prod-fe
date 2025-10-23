import { Grid, Menu, Popper, Tab, Tabs, Typography } from '@mui/material';
import React from 'react';
import { buttonColor, lineClamp } from 'src/constants/styles';
import { createStyles, CSSProperties, makeStyles } from '@mui/styles';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import { useTheme } from '@mui/material/styles';
const useStyles = makeStyles((theme: any) =>
  createStyles({
    root: {
      display: 'flex',
      marginTop: '8px',
      marginBottom: '20px',
      justifyContent: 'center'
    },
    title: {
      color: '#555',
      fontSize: '30px !important',
      fontWeight: '500 !important',
      padding: '30px 0'
    },
    headerProduct: {
      background: theme.palette.mode === 'dark' ? '#000' : '#fff',
      margin: '5px 2px'
    },
    itemTab: {
      ...lineClamp(1)
    } as CSSProperties,
    typographyMenu: {
      maxWidth: '230px',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      textOverflow: 'ellipsis',
      padding: '10px',
      cursor: 'pointer'
    },
    menuItem: {
      padding: '12px 6px !important'
    }
  })
);
export default function TabsMore(props) {
  const {
    data,
    dataSelected,
    handleChangeTabs,
    value,
    handleClickMenu,
    anchorEl,
    setAnchorEl,
    handleClick,
    handleClose,
    xsItem,
    smItem,
    textTabColor = buttonColor.backgroundColor,
    lineTabColor = buttonColor.backgroundColor,
    handleClickTab,
    maxWidth = '320px'
  } = props;
  const classes = useStyles();
  const theme = useTheme();

  const open = Boolean(anchorEl);

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={12}>
        <Tabs
          variant="fullWidth"
          centered
          value={value}
          sx={{
            '& .css-1aquho2-MuiTabs-indicator': {
              backgroundColor: `${lineTabColor} !important`
            }
          }}
          onChange={handleChangeTabs}
          className={classes.headerProduct}
        >
          {dataSelected.map(item => (
            <Tab
              label={
                <Typography
                  className={classes.itemTab}
                  sx={{
                    color: value === item.id ? textTabColor : ''
                  }}
                >
                  {item.title}
                </Typography>
              }
              onClick={() => handleClickTab(item.id)}
              key={item.id}
              value={item.id}
              style={{ textTransform: 'none', padding: '12px 6px' }}
            />
          ))}
          {dataSelected?.length > 5 && (
            <Tab
              label={
                <Typography className={classes.itemTab}>Xem thêm</Typography>
              }
              icon={!open ? <ArrowDropDownIcon /> : <ArrowDropUpIcon />}
              iconPosition="end"
              key={'more'}
              value={'more'}
              sx={{
                textTransform: 'none',
                padding: '12px 6px'
              }}
              onClick={handleClick}
            />
          )}
        </Tabs>
        <Popper
          anchorEl={anchorEl}
          id="account-menu"
          open={open}
          placement="bottom-end"
          sx={{ zIndex: '202 !important' }}
        >
          <Grid
            container
            style={{
              maxWidth: maxWidth,
              backgroundColor: theme.palette.mode === 'dark' ? '#000' : '#fff',
              boxShadow: '0px 2px 8px rgba(0,0,0,0.32)'
            }}
          >
            {data.map(item => (
              <Grid item xs={xsItem ?? 6} sm={smItem ?? 6} key={item.id}>
                <Typography
                  className={classes.typographyMenu}
                  style={{
                    color:
                      item.id === value
                        ? textTabColor
                        : theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#000',
                    textTransform: 'capitalize'
                  }}
                  onClick={() => handleClickMenu(item)}
                >
                  {item.title}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Popper>
      </Grid>
      <Grid item xs={12} sm={12}></Grid>
    </Grid>
  );
}
