import React from 'react';
import { useSelector } from 'react-redux';
import { makeStyles, createStyles } from '@mui/styles';
import { Theme, Divider, Box } from '@mui/material';
import ProfileHeader from '../GroupDetail/ProfileHeader';
import ProfileBody from '../GroupDetail/ProfileBody';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import SocialHeaderTab from 'src/components/SocialHeaderTab';
import { useMatchMedia } from 'src/common/useMatchMedia';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: '20px',
        width: '100%',
        overflowY: 'auto',
        maxWidth: '1100px',
        padding: '10px',
        backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
        [theme.breakpoints.down(1000)]: {
          display: 'none'
        }
      },
      groupPreview: {
        width: '100%',
        height: '1000px',
        overflow: 'auto',
        '&::-webkit-scrollbar': {
          width: '10px',
          height: '10px'
        },
        '&::-webkit-scrollbar-track': {
          background: theme.palette.mode === 'light' ? '#e5e5e5' : '#2c2c2c'
        },
        '&::-webkit-scrollbar-thumb': {
          background: theme.palette.mode === 'light' ? '#bdbdbd' : '#6b6b6b',
          borderRadius: '100px'
        },
        '&::-webkit-scrollbar-thumb:hover': {
          backgroundImage: 'linear-gradient(to bottom,#ffa400,#00aefd)'
        }
      },
      wrapHeader: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
        position: 'relative',
        pointerEvents: 'none'
      },
      profileHeader: {
        backgroundColor: 'button.primary.background',
        display: 'flex',
        padding: '0px 20px 0px 20px',
        justifyContent: 'space-between',
        [theme.breakpoints.up('xl')]: {
          width: '100%',
          maxWidth: 1100
        },
        [theme.breakpoints.down('xl')]: {
          width: '95%',
          maxWidth: 960
        },
        pointerEvents: 'none'
      }
    }),
  { index: 1 }
);

function GroupPreview(props) {
  const { refScroll } = props;
  const [keyTab, setKeyTab] = React.useState<any>({ id: 'post' });
  const classes = useStyles();

  const rolePreviewEdit = useSelector(
    (state: any) => state.groupReducer.groupRelationShip?.admin
  );

  const listButton: any = [
    {
      id: 'post',
      label: 'Thảo luận',
      action: () => {
        setKeyTab({ id: 'post' });
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit ? '(min-width:900px)' : '(min-width:540px)',
        true
      )
    },
    {
      id: 'intro',
      label: 'Giới thiệu',
      action: () => {
        setKeyTab({ id: 'intro' });
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit ? '(min-width:1000px)' : '(min-width:640px)',
        true
      )
    },
    {
      id: 'member',
      label: 'Thành viên',
      action: () => {
        setKeyTab({ id: 'member' });
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit ? '(min-width:1100px)' : '(min-width:740px)',
        true
      )
    },
    {
      id: 'event',
      label: 'Sự kiện',
      action: () => {
        setKeyTab({ id: 'event' });
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit ? '(min-width:1200px)' : '(min-width:840px)',
        true
      )
    },
    {
      id: 'file',
      label: 'File phương tiện',
      action: () => {
        setKeyTab({ id: 'file' });
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit ? '(min-width:1300px)' : '(min-width:940px)',
        true
      )
    },
    {
      id: 'more',
      label: 'Xem thêm',
      icon: (
        <i className="fa-solid fa-caret-down" style={{ color: '#65676b' }}></i>
      ),
      minWidthShowTab: !useMatchMedia(
        rolePreviewEdit ? '(min-width:1300px)' : '(min-width:940px)',
        true
      )
    }
  ];

  const renderButtonSearchGroup = () => (
    <IconButtonOptions
      icon={
        <i
          style={{ fontSize: '16px', fontWeight: '500' }}
          className="fa-light fa-magnifying-glass"
        ></i>
      }
      style={{
        margin: '0px 0px 0px 7px'
      }}
    />
  );

  const renderButtonOptionsGroup = () => (
    <IconButtonOptions
      icon={
        <i
          style={{ fontSize: '16px', fontWeight: '500' }}
          className="fa-solid fa-ellipsis"
        ></i>
      }
      style={{
        margin: '0px 0px 0px 7px'
      }}
    />
  );

  return (
    <Box className={classes.root}>
      <div className={classes.groupPreview}>
        <div className={classes.wrapHeader}>
          <ProfileHeader
            type="preview"
            setKeyTab={setKeyTab}
            renderButtonSearchGroup={renderButtonSearchGroup}
            renderButtonOptionsGroup={renderButtonOptionsGroup}
          />
          <Divider />
          <div className={classes.profileHeader} style={{}}>
            <SocialHeaderTab
              keyTab={keyTab}
              setKeyTab={setKeyTab}
              listButton={listButton}
            />
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center'
              }}
            >
              {/* {renderButtonSearchGroup()} */}
              {/* {renderButtonOptionsGroup()} */}
            </div>
          </div>
        </div>
        <div style={{ pointerEvents: 'none' }}>
          <ProfileBody
            type="preview"
            keyTab={keyTab}
            setKeyTab={setKeyTab}
            refScroll={refScroll}
          />
        </div>
      </div>
    </Box>
  );
}

export default GroupPreview;
