import { Grid, Popper, Tab, Tabs, Typography } from '@mui/material';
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
      background: theme.palette.mode === 'dark' ? '#000' : '#fff'
    },
    itemTab: {
      ...lineClamp(1)
    } as CSSProperties,
    typographyMenu: {
      maxWidth: '100%',
      // overflow: 'hidden',
      // whiteSpace: 'nowrap',
      // textOverflow: 'ellipsis',
      padding: '10px',
      cursor: 'pointer',
      // fontSize: '14px !important',
      // textTransform: 'capitalize',
      textAlign: 'center',
      transition: 'all 0.25s ease-in-out',
      '&:hover': {
        color: buttonColor.newTextColor
      }
    },
    menuItem: {
      padding: '12px 6px !important'
    }
  })
);
export default function TabsMoreCampaign(props) {
  const {
    dataSelected,
    handleChangeTabs,
    value,
    handleClickMenu,
    anchorEl,
    handleClick,
    xsItem,
    smItem,
    textTabColor = buttonColor.backgroundColor,
    lineTabColor = buttonColor.backgroundColor,
    handleClickTab,
    maxWidth = '500px',
    disabledTab
  } = props;

  const classes = useStyles();
  const theme = useTheme();
  const open = Boolean(anchorEl);

  return (
    <Grid
      container
      sx={{
        width: '100%',
        backgroundColor: theme.palette.mode === 'dark' ? '#000' : '#fff'
      }}
      direction="row"
      justifyContent="center"
    >
      <Grid
        item
        xs={12}
        sm={12}
        sx={{
          width: '100%',
          [theme.breakpoints.up('xl')]: {
            maxWidth: '1800px'
          },
          [theme.breakpoints.up('lg')]: {
            padding: '0px 100px'
          },
          [theme.breakpoints.down('lg')]: {
            padding: '0px 10px'
          }
        }}
      >
        <Tabs
          variant="fullWidth"
          centered
          value={value}
          sx={{
            '& .MuiTabs-indicator': {
              backgroundColor: `${lineTabColor} !important`
            }
          }}
          onChange={handleChangeTabs}
          className={classes.headerProduct}
        >
          {dataSelected?.slice(0, 5)?.map(item => (
            <Tab
              label={
                <Typography
                  className={classes.itemTab}
                  sx={{
                    color: value === item?.id ? textTabColor : ''
                  }}
                >
                  {item?.promotion?.title}
                </Typography>
              }
              onClick={() => handleClickTab(item?.id)}
              key={item?.id}
              value={item?.id}
              style={{ textTransform: 'none', padding: '22px 6px' }}
              disabled={disabledTab}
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
            {dataSelected?.slice(5)?.map(item => (
              <Grid
                item
                xs={dataSelected.length === 6 ? 12 : xsItem ?? 6}
                sm={dataSelected.length === 6 ? 12 : smItem ?? 6}
                key={item?.promotion.id}
              >
                <Typography
                  className={classes.typographyMenu}
                  onClick={() => handleClickMenu(item)}
                >
                  {item?.promotion?.title || item?.promotion?.text}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Popper>
      </Grid>
    </Grid>
  );
}
