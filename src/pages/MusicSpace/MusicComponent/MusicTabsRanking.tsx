import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { Box, Tab } from '@mui/material';
import { tabsClasses } from '@mui/material/Tabs';
import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import LoadingTable from './LoadingTable';
import MusicTable from './MusicTable';

const useStyles = makeStyles((theme: any) =>
  createStyles({
    tab: {
      '& .MuiTabs-indicator': {
        backgroundColor: 'unset'
      },
      '& .MuiButtonBase-root': {
        border: '1px solid #E5E5E5',
        borderRadius: '50px',
        height: '30px',
        minHeight: 'unset',
        padding: '0px 20px',
        margin: '0px 10px',
        color: theme.palette.mode === 'dark' ? '#fff' : '#000',
        textTransform: 'none'
      },
      '& .MuiButtonBase-root.Mui-selected': {
        background: 'rgba(113, 101, 224, 0.1)',
        color: '#7165E0'
      }
    },
    noItem: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center'
    },
    boxMusic: {
      display: 'flex',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'top'
    },
    tabList: {
      '& .MuiButtonBase-root': {
        textTransform: 'none',
        color: theme.palette.mode === 'dark' ? '#fff' : '#000',
        fontSize: '16px'
      },
      '& .MuiButtonBase-root.Mui-selected': {
        color: theme.palette.mode === 'dark' ? '#fff' : '#000'
      },
      '& .MuiTabs-indicator': {
        backgroundColor: '#7165E0'
      }
    }
  })
);

interface MusicProps {
  valueTab: string;
  valueTabMusic: string;
  listTabs: any[];
  listTabSong: any[];
  listItem: any[];
  isLoading: boolean;
  typeItem: string;
  typeTab: string;
  handleChange?: (event, newValue) => void;
  handleChangeTabMusic?: (event, newValue) => void;
  setNoti: () => void;
  setOpenSnackbar: () => void;
  setListItem: (array) => void;
  styleTabPanel?: any;
  params?: any;
  isUploaded?: boolean;
}

export default function MusicTabsRanking(props: MusicProps) {
  const {
    listTabs,
    listTabSong,
    listItem,
    setListItem,
    valueTab,
    valueTabMusic,
    isLoading,
    typeItem,
    typeTab,
    setNoti,
    setOpenSnackbar,
    handleChange,
    handleChangeTabMusic,
    styleTabPanel,
    isUploaded = false
  } = props;
  const classes = useStyles();

  return (
    <Box sx={{ width: '100%', typography: 'body1' }}>
      <TabContext value={valueTab}>
        {listTabs?.length > 0 && (
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <TabList
              onChange={handleChange}
              aria-label="lab API tabs example"
              className={classes.tabList}
            >
              {listTabs.map((item, index) => (
                <Tab label={item.label} value={item.value} key={index} />
              ))}
            </TabList>
          </Box>
        )}
        <TabPanel
          value={typeTab}
          sx={{ padding: '10px 0px', marginBottom: '40px', ...styleTabPanel }}
        >
          <TabContext value={valueTabMusic}>
            {listTabSong?.length ? (
              <Box
                className={classes.boxMusic}
                sx={{
                  flexGrow: 1
                }}
              >
                <TabList
                  onChange={handleChangeTabMusic}
                  className={classes.tab}
                  aria-label="lab API tabs example"
                  scrollButtons={true}
                  allowScrollButtonsMobile
                  variant="scrollable"
                  sx={{
                    [`& .${tabsClasses.scrollButtons}`]: {
                      '&.Mui-disabled': { opacity: 0.3 }
                    }
                  }}
                >
                  {listTabSong.map((el, index) => (
                    <Tab label={el.text} value={el.value} key={index} />
                  ))}
                </TabList>
              </Box>
            ) : null}
            <TabPanel value={typeItem} sx={{ padding: '0px' }}>
              <Box>
                {isLoading ? (
                  <LoadingTable number={10} />
                ) : (
                  <MusicTable
                    category={''}
                    item={listItem}
                    setNoti={setNoti}
                    setOpenSnackbar={setOpenSnackbar}
                    setNewDataAfterDelete={setListItem}
                    isShowStatus={isUploaded}
                  />
                )}
              </Box>
            </TabPanel>
          </TabContext>
        </TabPanel>
      </TabContext>
    </Box>
  );
}
