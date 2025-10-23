/* eslint-disable no-console */ /* eslint-disable @typescript-eslint/no-unused-vars */ /* eslint-disable react-hooks/exhaustive-deps */ /* eslint-disable jsx-a11y/alt-text */ import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Theme,
  Tooltip
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import Stories from 'react-insta-stories';
import { handleTimeShow } from 'src/helpers/string';

const useStyles = makeStyles((theme: Theme) => ({
  paperFullScreen: {
    backgroundColor: 'rgba(0,0,0) !important' as any,
    overflow: 'hidden',
    zIndex: 35
  },
  dialogTitle: {
    padding: '0 10px !important',
    position: 'absolute',
    height: 50,
    zIndex: 35,
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between'
  },
  wrapControl: {
    width: '90%',
    display: 'flex',
    alignItems: 'flex-end',
    position: 'absolute',
    bottom: 10
  },
  wrapPlay: {
    width: '20px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: '7px'
  },
  wrapText: {
    width: '100px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  wrapSlider: {
    width: '100%',
    height: '40px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  wrapVolume: {
    width: '35px',
    height: '90px',
    display: 'flex',
    alignItems: 'flex-end',
    flexDirection: 'column-reverse',
    paddingBottom: '17px'
  },
  wrapIcon: {
    marginBottom: '-10px',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  wrapVideo: {
    height: '100%',
    width: 'auto',
    borderRadius: 0
  }
}));

interface Props {
  open: boolean;
  handleClose?: any;
  listMedia?: any;
  userReducer?: any;
}

function DialogViewStory(props: Props) {
  const classes = useStyles();
  const { open, handleClose, listMedia, userReducer } = props;

  const listMediaRender = listMedia?.map(media =>
    Object.assign(media, {
      header: {
        heading: userReducer?.infor?.display_name,
        subheading: handleTimeShow(media?.created_at),
        profileImage:
          userReducer?.infor?.avatar_media?.show_url ??
          userReducer?.infor?.avatar_media?.preview_url ??
          userReducer?.infor?.avatar_media?.url
      },
      duration: 7000,
      styles: {
        width: '100%'
      }
    })
  );

  return (
    <>
      <Dialog
        fullScreen
        open={open}
        onClose={() => {
          handleClose();
        }}
        classes={{ paperFullScreen: classes.paperFullScreen }}
      >
        <DialogTitle classes={{ root: classes.dialogTitle }}>
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <Tooltip title="Nhấn ESC để đóng">
              <IconButton
                onClick={handleClose}
                sx={{
                  backgroundColor: 'black',
                  color: 'white',
                  width: '30px',
                  height: '30px',
                  margin: '10px 5px 10px 20px'
                }}
              >
                <i
                  style={{ fontSize: '16px' }}
                  className="fa-light fa-xmark-large"
                ></i>
              </IconButton>
            </Tooltip>
          </div>
        </DialogTitle>
        <DialogContent
          sx={{
            width: '100%',
            maxHeight: '100%',
            overflow: 'hidden',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 34,
            padding: 0
          }}
        >
          <Stories
            stories={listMediaRender}
            isPaused
            keyboardNavigation
            onAllStoriesEnd={handleClose}
            width="50vh"
            height="90vh"
            storyContainerStyles={{
              width: '100%'
            }}
            storyStyles={{
              width: '100%',
              minWidth: '500px'
            }}
          />
        </DialogContent>
        <DialogActions
          style={{
            display: 'flex',
            justifyContent: 'center',
            overflow: 'hidden'
          }}
        >
          <Box
            style={{
              maxWidth: '100%',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'row'
            }}
          ></Box>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default DialogViewStory;
