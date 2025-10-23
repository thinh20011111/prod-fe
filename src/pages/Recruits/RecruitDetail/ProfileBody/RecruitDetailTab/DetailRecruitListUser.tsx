import React, { useState } from 'react';
import {
  Theme,
  Typography,
  List,
  ListItemText,
  ListItem,
  ListItemAvatar,
  ListItemSecondaryAction
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import { boxShadow } from 'src/constants/styles';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogRecruitCreateCV from '../../../RecruitCenter/DialogRecruitCreateCV';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import SocialCutImage from 'src/components/SocialCutImage/SocialCutImage';
import noti from 'src/assets/images/Noti.svg';
import { handleChatNow } from 'src/pages/Chat/functionChat';
import { useDispatch, useSelector } from 'react-redux';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  typography: {
    padding: '8px 12px 6px',
    fontWeight: 'bold'
  },
  text: {
    fontSize: 14,
    fontWeight: 600,
    marginLeft: 5,
    color: '#65676b',
    textTransform: 'none'
  },
  wrapButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  divCreateFaq: {
    backgroundColor: theme.palette.background.primary,
    ...boxShadow,
    borderRadius: 10,
    width: '100%',
    padding: 15,
    margin: 6
  },
  divFlex: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  paperMenu: {
    boxShadow:
      'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0,0,0,0.05) 0px 0px 0px 1px, rgba(0,0,0,0.1) 0px 10px 15px -3px, rgba(0,0,0,0.05) 0px 4px 6px -2px'
  },
  divMore: {
    '&:hover': {
      cursor: 'pointer'
    },
    marginLeft: 'auto',
    marginRight: 'auto'
  },
  textSecondary: {
    fontSize: '14px'
  }
}));

const RecruitDetailListUser = (props: any) => {
  const classes = useStyles();
  const {
    recruitInfo,
    listData,
    openDialog,
    setOpenDialog,
    setCVSelect,
    cvSelect,

    openSnackbar,
    setOpenSnackbar
  } = props;
  const isButtonResolution = useMatchMedia('(min-width:1247px)', true);
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const theme = useTheme();
  const dispatch = useDispatch();
  const rocketId = useSelector((state: any) => state.meReducer.info).id || '';
  const listPopupChat = useSelector(
    (state: any) => state.socialChatReducer.listPopupChat
  );
  const renderListCandidate = () => {
    return (
      <>
        <div className={classes.divCreateFaq}>
          <div className={classes.divFlex}>
            <Typography variant="h6">
              Danh sách ứng tuyển
              {`(${
                listData && listData?.length > 99
                  ? +99
                  : listData?.length
                  ? listData?.length
                  : 0
              })`}
            </Typography>
          </div>
          <div style={{ padding: '5px 6px' }}>
            <List>
              {listData?.length
                ? listData?.map((el: any) => (
                    <ListItem key={el.account?.id}>
                      <ListItemAvatar>
                        <AvatarSocial
                          type="feed"
                          avatarObj={el.account?.avatar_media}
                          style={{ width: 60, height: 60, marginRight: '15px' }}
                          userId={el?.account?.id}
                          isPopup
                          object={el?.account}
                        />
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <>
                            <NameSocial
                              isPopup
                              name={el.account?.display_name}
                              object={el?.account}
                            />
                            <div
                              style={{ display: 'flex', alignItems: 'center' }}
                            >
                              <Typography className={classes.textSecondary}>
                                {`${el?.account?.friends_count} bạn bè`}
                              </Typography>
                            </div>
                          </>
                        }
                      />
                      <ListItemSecondaryAction>
                        <>
                          <ButtonInherit
                            label="Nhắn tin"
                            icon={
                              <SocialCutImage
                                image={noti}
                                item={{
                                  positionX: 0,
                                  positionY:
                                    theme.palette.mode === 'dark' ? -663 : -83
                                }}
                                zoom={0.6}
                                style={{ height: '35px', width: '36px' }}
                              />
                            }
                            action={() => {
                              const existsPopup = listPopupChat.find(el =>
                                el.conversation.rid.includes(el?.acount?.id)
                              );
                              if (!existsPopup) {
                                handleChatNow(el?.account, rocketId, dispatch);
                              }
                            }}
                          />
                          <ButtonInherit
                            label="Xem CV"
                            icon={
                              <i
                                style={{ fontSize: 15 }}
                                className="fa-sharp fa-solid fa-eye"
                              ></i>
                            }
                            action={() => {
                              setCVSelect({
                                account: el?.account,
                                title: null,
                                account_information: el?.account_information,
                                template: el?.template
                              });
                              setOpenDialog(3);
                            }}
                          />
                        </>
                      </ListItemSecondaryAction>
                    </ListItem>
                  ))
                : 'Hiện chưa có ứng viên'}
            </List>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className={classes.root}>
      <div
        style={{
          width: '100%',
          padding: '22px 0px',
          display: 'flex',
          alignItems: 'start'
        }}
      >
        {!isButtonResolution ? (
          <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {renderListCandidate()}
            </div>
          </div>
        ) : (
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                width: '100%'
              }}
            >
              {renderListCandidate()}
            </div>
          </div>
        )}
      </div>

      {openDialogInvite && recruitInfo?.id && (
        <DialogInvite
          open={openDialogInvite}
          setOpen={setOpenDialogInvite}
          title="Mời tham gia tuyển dụng"
          recruitId={recruitInfo?.id}
        />
      )}
      {openDialog && (
        <DialogRecruitCreateCV
          open={openDialog}
          setOpen={setOpenDialog}
          setCVSelect={setCVSelect}
          cvSelect={cvSelect}
          handleClose={() => setOpenDialog(null)}
          openSnackbar={openSnackbar}
          setOpenSnackbar={setOpenSnackbar}
        />
      )}
    </div>
  );
};

export default RecruitDetailListUser;
