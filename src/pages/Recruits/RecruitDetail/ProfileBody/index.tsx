import React, { useState } from 'react';
import { Theme } from '@mui/material';
import { makeStyles, createStyles } from '@mui/styles';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import RecruitDetailAbout from './RecruitDetailTab/DetailRecruitIntro/DetailRecruitIntro';
import {
  createDirectMessage,
  getSubscriptionRoom
} from 'src/apis/socialChat.apis';
import { selectedUserBoxChat } from 'src/store/action/socialChatAction';
import { useDispatch, useSelector } from 'react-redux';
import RecruitDetailListUser from './RecruitDetailTab/DetailRecruitListUser';
const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      rootRight: {
        height: '100%'
      },
      feed: {
        width: '100%'
      },
      grid: {
        height: '100%'
      },
      gridItem: {
        height: '100%'
      },
      typography: {
        padding: '8px 12px 6px',
        fontWeight: 'bold'
      },
      root: {
        display: 'flex',
        [theme.breakpoints.up('xl')]: {
          width: '85%',
          maxWidth: '1180px'
        },
        [theme.breakpoints.down('xl')]: {
          width: '95%',
          maxWidth: 950
        },
        marginBottom: 20,
        minHeight: '500px'
      }
    }),
  { index: 1 }
);

function Index(props) {
  const {
    keyTab,
    recruitInfo,
    renderInforCommon,
    renderAddInfoRecruit,
    listUserSuggest,
    listGroup,
    setOpenDialogShareToGroup,
    setShareTo,
    setCVSelect,
    cvSelect,
    openSnackbar,
    setOpenSnackbar,
    listData
  } = props;

  const classes = useStyles();
  const dispatch = useDispatch();
  const listPopupChat = useSelector(
    (state: any) => state.socialChatReducer.listPopupChat
  );
  const [openDialog, setOpenDialog] = useState<any>(false);
  const handleChatNow = async (user: any) => {
    try {
      const existsPopup = listPopupChat.find(el =>
        el.conversation.rid.includes(user.id)
      );
      if (!existsPopup) {
        const response = await createDirectMessage(user?.username);

        if (response.status === 200) {
          const roomId = JSON.parse(response.data.message).result.rid;
          const res = await getSubscriptionRoom(roomId);
          dispatch(selectedUserBoxChat(res.data.subscription));
        }
      }
    } catch (error) {}
  };
  const renderBody = (keyTab: any) => {
    let result: any = null;
    switch (keyTab) {
      case 'about': {
        result = (
          <div style={{ width: '100%' }}>
            <RecruitDetailAbout
              recruitInfo={recruitInfo?.info}
              renderAddInfoRecruit={renderAddInfoRecruit}
              renderInforCommon={renderInforCommon}
              listUserSuggest={listUserSuggest}
              listGroup={listGroup}
              setOpenDialogShareToGroup={setOpenDialogShareToGroup}
              setShareTo={setShareTo}
              openSnackbar={openSnackbar}
              setOpenSnackbar={setOpenSnackbar}
            />
          </div>
        );
        break;
      }
      case 'listUser': {
        result = (
          <div style={{ width: '80%' }}>
            <RecruitDetailListUser
              recruitInfo={recruitInfo?.info}
              listData={listData}
              openDialog={openDialog}
              setOpenDialog={setOpenDialog}
              setCVSelect={setCVSelect}
              cvSelect={cvSelect}
              handleChatNow={handleChatNow}
              openSnackbar={openSnackbar}
              setOpenSnackbar={setOpenSnackbar}
            />
          </div>
        );
        break;
      }
      default:
        break;
    }
    return result;
  };

  return (
    <>
      {recruitInfo?.error === true ? (
        <SocialEmptyLayout
          icon="fa-light fa-link"
          primaryText="Trang này không hiển thị"
          secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
      bạn đang cố mở có chính xác không."
        />
      ) : (
        <div className={classes.root}>
          <div
            className={classes.feed}
            style={
              recruitInfo?.error === false && keyTab.id === 'listUser'
                ? { display: 'flex', justifyContent: 'center' }
                : {}
            }
          >
            {renderBody(keyTab.id)}
          </div>
        </div>
      )}
    </>
  );
}

export default Index;
