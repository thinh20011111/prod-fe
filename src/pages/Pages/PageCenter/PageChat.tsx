import React from 'react';

import { Box, Card, Grid, Typography, useMediaQuery } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';

import { useSelector, useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';

import ButtonInherit from 'src/components/Button/ButtonInherit';

import GlobalPopupChat from 'src/pages/Chat/GlobalPopupChat/GlobalPopupChat';
import BoxChat from 'src/pages/Chat/BoxChat/BoxChat';
import InfoUserChatPage from 'src/pages/Chat/FullScreenChat/InfoUserChatPage';
import {
  resetListPopupChat,
  selectedUserBoxChat
} from 'src/store/action/socialChatAction';

const useStyles = makeStyles((theme: any) => ({
  root_chat: {
    height: '100vh',
    width: '100%',
    marginLeft: '10px',
    display: 'flex',
    flexDirection: 'column',
    marginTop: '0px'
    // alignItems: 'center'
  },
  styleBodyHeaderChatPage: {
    width: '100%',
    height: 'calc(100vh - 186px) !important',
    boxShadow:
      'rgba(9, 30, 66, 0.25) 0px 4px 8px -2px, rgba(9, 30, 66, 0.08) 0px 0px 0px 1px'
  },
  styleButtonHeaderChatPage: {
    width: '100%',
    height: '56px',
    borderRadius: '0px',
    display: 'flex',
    alignItems: 'center',
    borderBottom: '1px solid rgba(9, 30, 66, 0.25)'
  },
  root_commentChat_Nodata: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  },
  styleBoxChat: {
    display: 'flex',
    width: '100%',
    height: '100%'
  },
  styleRootNoChat: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    backgroundColor: theme.palette.mode === 'light' ? '#fafafa' : '#222222',
    fontSize: 20,
    fontWeight: 600
  },
  styleRootNoComment: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    backgroundColor: theme.palette.mode === 'light' ? '#fafafa' : '#222222'
  }
}));

const PageChat = ({ pageId }) => {
  const classes = useStyles();
  const theme: any = useTheme();
  const dispatch = useDispatch();
  const [totalMessage, setTotalMessage] = React.useState<number>(0);
  const [keyTabChatPage, setKeyTabChatPage] = React.useState<any>('messenger');
  const [openLeftConversation, setOpenRLeftConversation] =
    React.useState<any>(true);
  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  let query = useQuery();
  const listConversationsChatPage = useSelector(
    (state: any) => state.socialChatReducer.listConversationsChatPage
  );
  React.useEffect(() => {
    dispatch(resetListPopupChat());
  }, [pageId]);

  React.useEffect(() => {
    if (listConversationsChatPage && listConversationsChatPage.length > 0) {
      const result = listConversationsChatPage.reduce(
        (total: any, item: any) => {
          if (item.countUnreadPage > 0) {
            return total + 1;
          }
          return total;
        },
        0
      );
      setTotalMessage(result);
    } else {
      setTotalMessage(0);
    }
  }, [JSON.stringify(listConversationsChatPage)]);
  const listPopupChat = useSelector(
    (state: any) => state.socialChatReducer.listPopupChat
  );

  const styleAntabSelected = {
    marginRight: '0px',
    marginLeft: '5px',
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.button.primary.background
  };
  const styleAntabDefault = {
    fontWeight: '400',
    backgroundColor: theme.palette.button.default.background
  };
  const styleAntabHover = {
    opacity: 0.8
  };
  const styleRoot = {
    position: 'relative',
    paddingRight: 0,
    height: '100%',
    paddingTop: '0px',
    zIndex: '10px !important'
  };
  const styleBox = {
    borderRadius: '0px',
    height: '100% !important',
    maxHeight: '100%',
    width: '100%'
  };
  const styleRootHeader = {
    paddingTop: 6,
    height: 54
  };
  const renderBaseButtonAntd = (label: any, keytab: any) => {
    return (
      <ButtonInherit
        label={label}
        style={
          keyTabChatPage === keytab
            ? styleAntabSelected
            : { ...styleAntabSelected, ...styleAntabDefault }
        }
        action={() => {
          setKeyTabChatPage(keytab);
        }}
        styleHover={styleAntabHover}
      />
    );
  };

  const matches = useMediaQuery('(min-width:920px)');
  const renderNoCommentPage = () => {
    return (
      <Box className={classes.root_commentChat_Nodata}>
        <Typography fontWeight="500">Không có bình luận</Typography>
        <Typography textAlign="center">
          Đánh giá và bình luận về bài viết của bạn sẽ xuất hiện ở đây.
        </Typography>
      </Box>
    );
  };
  React.useEffect(() => {
    let roomId = query.get('rid');

    if (listConversationsChatPage.length > 0 && !!roomId) {
      dispatch(
        selectedUserBoxChat(
          listConversationsChatPage?.filter(
            (item: any) => item?._id === roomId
          )[0]
        )
      );
    }
  }, [dispatch, listConversationsChatPage, query]);
  return (
    <Box sx={{ marginLeft: '16px', marginTop: '16px' }}>
      <Box>
        <Typography fontSize="20px" fontWeight="800px">
          Hộp thư
        </Typography>
        <Typography fontSize="14px">
          Trả lời tin nhắn, thiết lập tin trả lời tự động và hơn thế nữa.
        </Typography>
      </Box>
      <Grid className={classes.styleBodyHeaderChatPage}>
        <Card className={classes.styleButtonHeaderChatPage}>
          <Box sx={{ padding: '10px 16px' }}>
            {renderBaseButtonAntd(
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                Tất cả tin nhắn{' '}
                <Box
                  sx={{
                    width: totalMessage >= 10 ? '22px' : '20px',
                    height: totalMessage >= 10 ? '22px' : '20px',
                    backgroundColor: 'red',
                    color: '#fff',
                    borderRadius: '100%',
                    fontSize: totalMessage >= 10 ? '11px' : '12px',
                    marginLeft: '4px',
                    display: totalMessage === 0 ? 'none' : 'block'
                  }}
                >
                  {totalMessage > 99 ? '99+' : totalMessage}
                </Box>
              </Box>,
              'messenger'
            )}
            {/* {renderBaseButtonAntd('Bình luận trên Emso', 'comment')} */}
          </Box>
        </Card>
        <Card
          sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            borderRadius: '0px'
          }}
        >
          <Grid
            sx={{
              height: '100%',
              borderRadius: '0px',
              minWidth: !matches ? '100px' : '360px',
              width: '100%'
            }}
            item
            xs={1}
          >
            {keyTabChatPage === 'comment' ? (
              renderNoCommentPage()
            ) : keyTabChatPage === 'messenger' ? (
              listConversationsChatPage ? (
                <GlobalPopupChat
                  anchorEl={true}
                  styleRoot={styleRoot}
                  styleBox={styleBox}
                  styleBody={{}}
                  type="chatPage"
                  pageId={pageId}
                />
              ) : null
            ) : null}
          </Grid>
          <Grid
            sx={{
              height: '100%',
              backgroundColor:
                keyTabChatPage === 'comment' ? '#ebedf0' : '#fff',
              borderRadius: '0px'
            }}
            item
            xs={11}
          >
            {keyTabChatPage === 'messenger' ? (
              listPopupChat.length > 0 ? (
                <>
                  {listPopupChat
                    .filter(
                      (item: any) =>
                        item?.conversation?.rid === query.get('rid')
                    )
                    .map((el: any, index: any) => {
                      return (
                        <div
                          className={classes.styleBoxChat}
                          key={el.conversation.rid}
                        >
                          <BoxChat
                            keyRender={el.conversation.rid}
                            isChatPage={'yes'}
                            conversation={el}
                            type="chatPage"
                            styleRoot={{
                              marginTop: '0px',
                              marginLeft: '0px',
                              height: '100%',
                              width: '100%',
                              borderRadius: '0px',
                              zIndex: 40
                            }}
                            styleRootHeader={styleRootHeader}
                            setOpenRLeftConversation={setOpenRLeftConversation}
                            openLeftConversation={openLeftConversation}
                            styleBodyChat={{
                              maxHeight:
                                keyTabChatPage === 'messenger'
                                  ? '100%'
                                  : '450px'
                            }}
                          />
                          {openLeftConversation && (
                            <InfoUserChatPage
                              conversation={el?.conversation}
                              setOpenRLeftConversation={
                                setOpenRLeftConversation
                              }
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
              )
            ) : (
              <div className={classes.styleRootNoComment}>
                Chưa có bình luận nào trên trang của bạn
              </div>
            )}
          </Grid>
        </Card>
      </Grid>
    </Box>
  );
};

export default PageChat;
