import React from 'react';
import { Theme, useMediaQuery } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useRouteMatch } from 'react-router-dom';
import { selectedUserBoxChat } from 'src/store/action/socialChatAction';

import { scrollStyle } from 'src/constants/styles';
import BoxChat from 'src/pages/Chat/BoxChat/BoxChat';
import InforConversation from './InforConversation';
import CreateNewConversation from 'src/pages/Chat/BoxChat/CreateNewConversation';
import SuspenseConversation from 'src/pages/Chat/GlobalPopupChat/SuspenseConversation';
import { default as SnackbarNotification } from 'src/components/Snackbar/SnackbarSocial';
const LazyGlobalPopupChat = React.lazy(
  () => import('src/pages/Chat/GlobalPopupChat/GlobalPopupChat')
);

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    height: 'calc(100vh - 75px)',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
    borderTop: '1px solid rgba(0,0,0,0.10)',
    width: 700,
    margin: '0 auto',
    marginTop: '20px',
    padding: '12px',
    overflow: 'hidden auto',
    ...scrollStyle
  },
  styleRootNoChat: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%'
  },
  left: {
    maxWidth: '360px'
  },
  styleRoot: {
    display: 'flex',
    width: '100%',
    height: 'calc(100vh - 55px)',
    '@media (max-width: 600px)': {
      height: 'calc(100% - 55px)'
    },
    overflow: 'hidden'
  },
  styleBoxChat: {
    display: 'flex'
  }
}));
const styleRoot = {
  position: 'relative',
  paddingRight: 0,
  height: '100%'
};
const styleBox = {
  borderRadius: '0px',
  height: '100% !important',
  maxHeight: '100%'
};
const styleRootBoxChat = {
  marginLeft: 0,
  height: '100% !important'
};
const styleRootHeader = {
  paddingTop: 6,
  height: 'auto'
};
function FullScreenChat() {
  const classes = useStyles();
  const match: any = useRouteMatch();
  const dispatch = useDispatch();
  const [openLeftConversation, setOpenRLeftConversation] =
    React.useState<any>(false);
  const [openDialogSearchConversation, setOpenDialogSearchConversation] =
    React.useState<any>(false);
  const location = useLocation();
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const matches = useMediaQuery('(min-width:924px)');

  const listConversations = useSelector(
    (state: any) => state.socialChatReducer.listConversations
  );
  const listPopupChat = useSelector(
    (state: any) => state.socialChatReducer.listPopupChat
  );

  React.useEffect(() => {
    document.body.style.position = 'fixed';

    return () => {
      document.body.style.position = 'static';
    };
  }, []);

  React.useEffect(() => {
    let { id } = match.params;
    if (listConversations.length > 0) {
      const isCheckRoomInConversations = listConversations?.filter(
        (item: any) => item?.rid === id
      )[0];
      if (isCheckRoomInConversations) {
        dispatch(selectedUserBoxChat(isCheckRoomInConversations));
      }
    }
  }, [match.params.id, listConversations.length]);
  const commonWidth = matches ? 'calc(100% - 360px)' : 'calc(100% - 100px)';

  return (
    <div className={classes.styleRoot}>
      <div className={classes.left}>
        <React.Suspense fallback={<SuspenseConversation />}>
          <LazyGlobalPopupChat
            anchorEl={true}
            styleRoot={styleRoot}
            styleBox={styleBox}
            type="fullScreen"
          />
        </React.Suspense>
      </div>
      {location.pathname === `/messages/news` ? (
        <div className={classes.styleBoxChat} style={{ width: '100%' }}>
          <CreateNewConversation />
        </div>
      ) : Object.keys(listPopupChat).length ? (
        <>
          {listPopupChat
            .filter(
              (item: any) => item?.conversation?.rid === match?.params?.id
            )
            .map((el: any, index: any) => {
              return (
                <div
                  className={classes.styleBoxChat}
                  key={el.conversation.rid}
                  style={{
                    width: openLeftConversation ? commonWidth : commonWidth
                  }}
                >
                  <BoxChat
                    keyRender={el.conversation.rid}
                    conversation={el}
                    type="fullScreen"
                    styleRoot={{
                      ...styleRootBoxChat,
                      width: openLeftConversation
                        ? 'calc(100% - 300px)'
                        : '100% !important'
                    }}
                    styleRootHeader={styleRootHeader}
                    setOpenRLeftConversation={setOpenRLeftConversation}
                    openLeftConversation={openLeftConversation}
                    openDialogSearchConversation={openDialogSearchConversation}
                    setOpenDialogSearchConversation={
                      setOpenDialogSearchConversation
                    }
                  />
                  {openLeftConversation && (
                    <InforConversation
                      conversation={el?.conversation}
                      idSubRocket={el?.idSubRocket}
                      openDialogSearchConversation={
                        openDialogSearchConversation
                      }
                      setOpenDialogSearchConversation={
                        setOpenDialogSearchConversation
                      }
                      setOpenSnackbar={setOpenSnackbar}
                      setNoti={setNoti}
                    />
                  )}
                  {openSnackbar &&
                    noti.message?.length > 0 && ( //noti các hành vi khác
                      <SnackbarNotification
                        open={openSnackbar}
                        setOpen={setOpenSnackbar}
                        code={noti.code}
                        message={noti.message}
                      />
                    )}
                </div>
              );
            })}
        </>
      ) : (
        <div className={classes.styleRootNoChat}>
          Hãy chọn một đoạn chat hoặc bắt đầu cuộc trò chuyện mới
        </div>
      )}
    </div>
  );
}

export default React.memo(FullScreenChat);
