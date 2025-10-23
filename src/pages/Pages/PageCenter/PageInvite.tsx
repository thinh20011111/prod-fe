import { Box, Card, CardActions, Grid, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import search from 'src/assets/images/group/search.svg';
import ButtonCustom from 'src/components/Button/Button';

import Dexie from 'dexie';
import { useDispatch, useSelector } from 'react-redux';
import {
  createRoomChatPage,
  getSubscriptionRoom
} from 'src/apis/socialChat.apis';
import {
  respondInviteFollowsPage,
  respondInviteManagePage
} from 'src/apis/socialPages.api';
import { useMatchMedia } from 'src/common/useMatchMedia';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import Loading from 'src/components/Loading/Loading';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import { selectedUserBoxChat } from 'src/store/action/socialChatAction';
import imageDefault from 'src/assets/images/pages_profile.png';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    borderRadius: 10,
    marginTop: 10,
    marginLeft: 0,
    width: '100%'
  },
  rootCard: {
    border: '1px solid rgba(0,0,0,0.1)',
    boxShadow: 'none !important',
    borderRadius: '10px !important',
    height: '100%',
    minHeight: '190px',
    cursor: 'pointer'
  },
  textTitlePage: {
    fontWeight: '700 !important',
    marginBottom: 0,
    wordBreak: 'break-word'
  }
}));

const PageInvite = ({ pagesList, pageListInviteAdmin, isLoading, meInfo }) => {
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const [pageInfo, setPageInfo] = useState<any>(null);
  const [listInviteAction, setListInviteAction] = useState<any>([]);
  const [openDialogDecline, setOpenDialogDecline] = useState(false);
  const [openDialogInvite, setOpenDialogInvite] = useState(false);
  const noneMobile = useMatchMedia('(min-width:947px)', true);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const handleCreateChatPage = async (page: any) => {
    try {
      let response = await createRoomChatPage({ prid: page?.id });
      if (response.status === 200) {
        const roomId = response.data.discussion?._id;

        const res = await getSubscriptionRoom(roomId);
        dispatch(selectedUserBoxChat(res.data.subscription));
      }
    } catch (error) {
      console.log(error);
    }
  };
  const listOptionInvite = (page: any) => {
    return [
      [
        {
          id: 'send_message',
          label: 'Gửi tin nhắn',
          icon: 'fa-brands fa-facebook-messenger',
          styleIcon: { fontSize: '20px', fontWeight: '500' },
          action: () => {
            handleCreateChatPage(page);
          }
        },
        {
          id: 'invite_fiend',
          label: 'Mời bạn bè',
          icon: 'fa-light fa-box-check',
          styleIcon: { fontSize: '20px', fontWeight: '500' },
          action: () => {
            setOpenDialogInvite(true);
          }
        }
      ],
      [
        {
          id: 'decline',
          label: 'Từ chối',
          icon: 'fa-light fa-circle-xmark',
          styleIcon: { fontSize: '20px', fontWeight: '500' },
          action: () => {
            setOpenDialogDecline(true);
          }
        }
      ]
    ];
  };

  const handleAcceptInvite = async (id: any, type: any, typeInvite: any) => {
    try {
      let newInviteList: any = [
        ...listInviteAction,
        { id: id, typeAction: type, typeInvite: typeInvite }
      ];
      if (typeInvite === 'like_follow') {
        let response = await respondInviteFollowsPage(id, { type: type });
        if (response.status === 200) {
          setListInviteAction(newInviteList);
          handleClose();
        }
      } else {
        let response = await respondInviteManagePage(id, { type: type });
        if (response.status === 200) {
          setListInviteAction(newInviteList);
          handleClose();
        }
      }

      setOpenDialogDecline(false);
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: error.response.status,
        message:
          'Tài khoản của bạn đã đạt tối đa số lượng 25 page có thể làm quản trị viên.'
      });
    }
  };

  const handleClose = () => {
    setOpenDialogDecline(false);
    setPageInfo(null);
  };

  const optionRenderIconButtonInvitePage = (page: any) => {
    if (listInviteAction?.find(el => el.id === page.id)?.typeAction) {
      return [listOptionInvite(page)[0]];
    } else {
      return listOptionInvite(page);
    }
  };

  const optionRenderIconButton = (page: any) => {
    switch (listInviteAction?.find(el => el.id === page.id)?.typeAction) {
      case 'rejected':
        return [listOptionInvite(page)[0]];
      case 'approved':
        return [[listOptionInvite(page)[0][1]]];
      default:
        return listOptionInvite(page);
    }
  };

  const renderContentCard = (pageInvite: any) => {
    return (
      <Box sx={{ height: '80%', marginTop: '10px' }}>
        <div
          onClick={(event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
            if (event.target === event.currentTarget) {
              history.push(
                `/page/${
                  pageInvite.page?.username
                    ? pageInvite.page.username
                    : pageInvite.page.id
                }`
              );
            }
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              padding: '0px 10px 5px 16px',
              width: '100%'
            }}
          >
            <AvatarSocial
              type="avatar"
              avatarObj={
                pageInvite?.page?.avatar_media ?? {
                  show_url: imageDefault
                }
              }
              object={pageInvite?.page}
              style={{
                width: 96,
                height: 96,
                margin: '10px 15px 0px 0px',
                border: '1px solid #fff'
              }}
              // isPopup
              isInvitePage
            />
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '15px 16px 0px'
              }}
            >
              <Typography
                gutterBottom
                variant="h6"
                className={classes.textTitlePage}
                onClick={() => {
                  history.push(
                    `/page/${
                      pageInvite.page?.username
                        ? pageInvite.page.username
                        : pageInvite.page.id
                    }`
                  );
                }}
              >
                {pageInvite?.page?.title}
              </Typography>
              <Typography
                variant="caption"
                fontSize={'15px'}
                // color="#050505"
                fontWeight="600"
              >
                {pageInvite?.page?.page_categories?.length
                  ? pageInvite.page.page_categories[0]?.text
                  : 'Danh mục chưa xác định'}
              </Typography>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: '10px'
                }}
              >
                <AvatarSocial
                  type="avatar"
                  avatarObj={pageInvite?.account?.avatar_media}
                  style={{
                    width: 32,
                    height: 32,
                    margin: '0px 5px 0px 0px',
                    border: '1px solid #fff',
                    flexShrink: 0,
                    zIndex: 1000
                  }}
                />

                <Box sx={{ display: 'inline-block' }}>
                  <NameSocial
                    type="pageInvite"
                    isPopup
                    name={pageInvite?.account?.display_name}
                    object={pageInvite?.account}
                  />

                  <Typography
                    style={{
                      display: 'inline',
                      margin: '0px 4px 1px 4px'
                    }}
                  >
                    đã mời bạn{' '}
                    {(pageInvite.role === 'moderator' &&
                      'làm Người kiểm duyệt') ||
                      (pageInvite.role === 'admin' && 'làm Quản trị viên') ||
                      (pageInvite.invitation_type === 'like' && 'thích') ||
                      (pageInvite.invitation_type === 'follow' &&
                        'theo dõi')}{' '}
                    một trang
                  </Typography>
                </Box>
              </div>
            </div>
          </div>
        </div>
      </Box>
    );
  };
  return (
    <div
      className={classes.root}
      style={{
        minWidth: noneMobile ? '800px !important' : '0px',
        maxWidth: noneMobile ? '868px' : 'auto',
        padding: noneMobile ? '15px 20px 20px 20px' : '8px',
        marginTop: 10,
        marginLeft: 0,
        width: noneMobile ? '80%' : '95%'
      }}
    >
      <Typography variant="h5" fontWeight={700}>
        Lời mời
      </Typography>

      <Grid container sx={{ justifyContent: 'center' }}>
        {pageListInviteAdmin.length !== 0 && (
          <Grid container item spacing={2} sx={{ marginTop: '2px' }}>
            <Typography
              variant="h6"
              fontWeight={700}
              sx={{ marginLeft: '18px' }}
            >
              Lời mời quản lý Trang
            </Typography>
            {pageListInviteAdmin?.map((pageInvite: any, index) => (
              <Grid key={index} item sm={12}>
                <Card
                  classes={{ root: classes.rootCard }}
                  sx={{ overflow: 'unset !important' }}
                >
                  {renderContentCard(pageInvite)}
                  <Box sx={{ position: 'relative', bottom: '30px' }}>
                    <CardActions
                      sx={{ display: 'flex', justifyContent: 'center' }}
                    >
                      {listInviteAction.find(
                        el => el.id === pageInvite.page.id
                      ) ? (
                        <ButtonCustom
                          icon={<i className="fa-duotone fa-box-check"></i>}
                          label={
                            listInviteAction.find(
                              el => el.id === pageInvite.page.id
                            )?.typeAction === 'approved' &&
                            listInviteAction.find(
                              el => el.id === pageInvite.page.id
                            )?.typeInvite === 'manage'
                              ? 'Đã chấp nhận'
                              : ' Đã từ chối'
                          }
                          style={{
                            backgroundColor: '#dbdbdb',
                            color: '#65676B',
                            fontWeight: '500',
                            width: '89%'
                          }}
                        />
                      ) : (
                        <ButtonCustom
                          action={() => {
                            handleAcceptInvite(
                              pageInvite?.page?.id,
                              'approved',
                              'manage'
                            );
                          }}
                          icon={
                            !pageInvite?.role ? (
                              pageInvite.invitation_type === 'like' ? (
                                <i className="fa-solid fa-thumbs-up"></i>
                              ) : (
                                <i className="fa-solid fa-box-check"></i>
                              )
                            ) : null
                          }
                          label={'Chấp nhận'}
                          style={{
                            fontWeight: '500',
                            width: '89%'
                          }}
                        />
                      )}
                      <IconButtonOptions
                        icon={
                          <i
                            style={{ fontSize: '16px', fontWeight: '500' }}
                            className="fa-solid fa-ellipsis"
                          ></i>
                        }
                        openPopup={true}
                        disablePortal={false}
                        action={() =>
                          setPageInfo({ ...pageInvite?.page, role: 'manage' })
                        }
                        style={{ margin: '0px 0px 0px 7px' }}
                        options={optionRenderIconButton(pageInvite?.page)}
                      />
                    </CardActions>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
        {isLoading ? (
          <Loading style={{ margin: '50px 0px' }} />
        ) : (
          pagesList?.length !== 0 && (
            <Grid container item spacing={2} sx={{ marginTop: '5px' }}>
              <Typography
                variant="h6"
                fontWeight={700}
                sx={{ marginLeft: '16px' }}
              >
                Lời mời thích trang
              </Typography>
              {pagesList?.map((item: any, index) => (
                <Grid key={index} item sm={12}>
                  <Card
                    classes={{ root: classes.rootCard }}
                    sx={{ overflow: 'unset !important' }}
                  >
                    {renderContentCard(item)}
                    <Box sx={{ position: 'relative', bottom: '30px' }}>
                      <CardActions
                        sx={{ display: 'flex', justifyContent: 'center' }}
                      >
                        {listInviteAction.find(el => el.id === item.page.id) ? (
                          <ButtonCustom
                            icon={<i className="fa-duotone fa-box-check"></i>}
                            label={
                              listInviteAction.find(
                                el => el.id === item.page.id
                              )?.typeAction === 'approved' &&
                              listInviteAction.find(
                                el => el.id === item.page.id
                              )?.typeInvite === 'like_follow'
                                ? 'Đã chấp nhận'
                                : ' Đã từ chối'
                            }
                            style={{
                              backgroundColor: '#dbdbdb',
                              color: '#65676B',
                              fontWeight: '500',
                              width: '89%'
                            }}
                          />
                        ) : (
                          <ButtonCustom
                            action={() => {
                              handleAcceptInvite(
                                item?.page?.id,
                                'approved',
                                'like_follow'
                              );
                            }}
                            icon={
                              item.invitation_type === 'like' ? (
                                <i className="fa-solid fa-thumbs-up"></i>
                              ) : (
                                <i className="fa-solid fa-box-check"></i>
                              )
                            }
                            label={'Chấp nhận'}
                            style={{
                              fontWeight: '500',
                              width: '89%'
                            }}
                          />
                        )}
                        <IconButtonOptions
                          icon={
                            <i
                              style={{ fontSize: '16px', fontWeight: '500' }}
                              className="fa-solid fa-ellipsis"
                            ></i>
                          }
                          openPopup={true}
                          disablePortal={false}
                          action={() => {
                            setPageInfo(item?.page);
                          }}
                          style={{ margin: '0px 0px 0px 7px' }}
                          options={optionRenderIconButtonInvitePage(item?.page)}
                        />
                      </CardActions>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )
        )}

        {!pagesList?.length && !pageListInviteAdmin.length && !isLoading && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: ' center',
              justifyContent: 'center'
            }}
          >
            <img src={search} alt="search" width={92} height={92} />
            <Typography
              style={{
                margin: 20,
                color: '#65676b',
                fontSize: 20,
                fontWeight: 700,
                textAlign: 'center'
              }}
            >
              Không có kết quả nào được tìm thấy
            </Typography>
          </div>
        )}
      </Grid>
      <DialogConfirmDelete
        open={openDialogDecline}
        handleClose={handleClose}
        title="Từ chối lời mời"
        text="Bạn có chắc chắn muốn từ chối lời mời này không? Bạn sẽ không nhìn thấy thông tin mới của Trang này trên Bảng feed."
        action={() =>
          handleAcceptInvite(
            pageInfo?.id,
            'rejected',
            pageInfo?.role === 'manage' ? 'manage' : 'like_follow'
          )
        }
        labelButton="Từ chối"
      />
      <DialogInvite
        open={openDialogInvite}
        setOpen={setOpenDialogInvite}
        pageInfo={pageInfo}
      />
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </div>
  );
};

export default PageInvite;
