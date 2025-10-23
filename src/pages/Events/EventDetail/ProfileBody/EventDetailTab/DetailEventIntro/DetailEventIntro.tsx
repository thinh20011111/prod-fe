import { Box, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import StickyBox from 'react-sticky-box';
import { getListHostEvent } from 'src/apis/socialEvent.api';
import { likeFollowPage } from 'src/apis/socialPages.api';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ButtonCustom from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import Carousel from 'src/components/Carousel';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogViewGuestEvent from 'src/components/Dialog/DialogViewGuest';
import ListButton from 'src/components/List/ListButton';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import Location from 'src/components/SocialFieldUpdate/location';
import { boxShadowCardEdit, buttonColor } from 'src/constants/styles';
import { limitText } from 'src/common/limitText';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  wrapContent: {
    borderRadius: 10,
    marginTop: 20,
    padding: '10px 10px 0px 10px'
  },
  wrapHeader: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: '10px 10px 0px 10px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    margin: 30,
    ...boxShadowCardEdit
  },
  avatar: {
    width: '168px !important',
    height: '168px !important',
    margin: '0px 20px',
    border: '5px solid #fff',
    cursor: 'pointer',
    backgroundColor: '#bdbdbd'
  },
  cardContent: {
    backgroundColor: 'transparent',
    display: 'flex',
    flexDirection: 'column'

    // backgroundImage: 'linear-gradient(to bottom, #232526, #414345)'
  },
  headerProfileDetail: {
    // '& > div': {
    //   overflow: 'inherit'
    // },
    display: 'flex',
    alignItems: 'flex-end'
  },
  media: {
    maxWidth: '100%',
    height: 450,
    width: '100%',
    borderRadius: 10,
    marginTop: '450px'
  },
  textName: {
    fontWeight: 'bold !important'
  },
  textAction: {
    color: '#65676b',
    fontFamily: 'inherit',
    fontWeight: 600
  },
  cardRoot: {
    margin: '8px 15px 15px 15px',
    borderRadius: '10px !important',
    border: '0px !important',
    width: '100%'
  },
  typography: {
    padding: '8px 12px 6px',
    fontWeight: 'bold'
  },
  message_sender_bottom: {
    width: '100%'
    // display: 'flex',
    // justifyContent: 'center'
  },
  message_sender_top: {
    display: 'flex',
    borderBottom: '1px solid #eff2f5',
    padding: '15px',
    alignItems: 'center'
  },
  message_sender: {
    backgroundColor: 'white',
    marginTop: '6px',
    boxShadow: ' 0px 5px 7px -7px rgba(0, 0, 0, 0.75)',
    width: '100%',
    borderRadius: '10px'
  },
  buttonCreatePost: {
    width: '100%',
    borderRadius: 20,
    backgroundColor: '#f1f2f5',
    padding: 10,
    marginLeft: 10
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
  }
}));

const EventDetailAbout = (props: any) => {
  const classes = useStyles();
  const {
    eventInfo,
    renderAddInfoEvent,
    renderDetailEvent,
    listUserSuggest,
    listGroup,
    setOpenDialogShareToGroup,
    setShareTo
  } = props;
  const history = useHistory();
  const [openDialogViewGuest, setOpenDialogViewGuest] =
    React.useState<any>(false);

  const isButtonResolution = useMatchMedia('(min-width:1247px)', true);
  const [listHostEvent, setListHostEvent] = useState<any>([]);
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);

  const renderGroupSuggest = () => {
    return (
      <Box
        sx={{
          borderRadius: '10px',
          margin: '12px 0px',
          padding: '0px 8px 8px 8px',
          width: '100%',
          backgroundColor: 'background.primary'
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography className={classes.typography} variant="h6">
            <b>Chia sẻ với nhóm</b>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: buttonColor.backgroundColor,
              cursor: 'pointer',
              '&:hover': {
                textDecoration: 'underline'
              }
            }}
            onClick={() => {
              setShareTo('group');
              setOpenDialogShareToGroup(true);
            }}
          >
            Xem tất cả
          </Typography>
        </div>
        <div style={{ padding: '0px 6px' }}>
          <ListButton
            styleTitle={{
              display: '-webkit-box',
              wordBreak: 'break-word',
              WebkitLineClamp: 1
            }}
            item={
              listGroup &&
              listGroup.filter((el: any, index: any) => index < 3 && el)
            }
            typeAction={'action'}
          />
        </div>
      </Box>
    );
  };

  const renderItem = (item: any, index: any) => {
    return (
      <Box
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexDirection: 'column',
          padding: '18px',
          width: '100%',
          height: '100%',
          margin: '8px 0px 0px 0px',
          border: 'solid 1px #a3a3a3',
          // boxShadow: '1px 1px 1px 1px #e8e8e8',
          borderRadius: '8px'
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
            cursor: 'pointer'
          }}
          onClick={() => {
            history.push(
              item?.page_owner
                ? `/page/${item?.page_owner?.username ?? item?.page_owner?.id}`
                : `/user/${
                    item?.account?.username
                      ? item.account.username
                      : item?.account?.id
                  }`
            );
          }}
        >
          <AvatarSocial
            type="feed"
            style={{
              width: '168px',
              height: '168px',
              margin: '0px 10px',
              cursor: 'pointer'
            }}
            avatarObj={
              item.page_owner
                ? item?.page_owner?.avatar_media
                : item?.account?.avatar_media
            }
          />

          <Typography
            sx={{ fontWeight: '600', fontSize: 17, margin: '8px 0px' }}
            align="center"
          >
            {limitText(
              item?.page_owner
                ? item?.page_owner?.title
                : item?.account?.display_name,
              20
            )}
          </Typography>
        </div>
        <div
          style={{
            paddingTop: '14px',
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
            borderTop: 'solid 1px #d3d1d1'
          }}
        >
          <ButtonInherit
            icon={
              item?.page_owner ? (
                <i className="fa-light fa-thumbs-up"></i>
              ) : (
                <i className="fa-light fa-square-user"></i>
              )
            }
            label={
              item?.page_owner?.page_relationship?.like
                ? 'Bỏ thích'
                : item?.page_owner?.page_relationship?.like === false
                ? 'Thích'
                : 'Xem'
            }
            fullWidth={true}
            action={() => {
              item?.page_owner?.id
                ? item?.page_owner?.page_relationship?.like
                  ? handleLikePage(item.page_owner.id, 'unlikes')
                  : handleLikePage(item.page_owner.id, 'likes')
                : history.push(
                    `/user/${
                      item?.account?.username
                        ? item.account.username
                        : item?.account?.id
                    }`
                  );
            }}
          />
        </div>
      </Box>
    );
  };

  const renderHostEvent = () => {
    return (
      <Carousel
        title="Gặp gỡ người tổ chức"
        component={renderItem}
        data={listHostEvent}
        hiddenAction={true}
        styleRoot={{
          maxHeight: '380px',
          minHeight: '200px',
          height: 'calc(30vh + 220px)',
          overflowY: 'hidden',
          paddingRight: '10px',
          justifyContent: 'center'
        }}
        styleTitle={{ fontSize: 20, marginBottom: '-12px' }}
        itemComponentStyle={{
          height: '100%'
        }}
      />
    );
  };

  const renderGuest = () => {
    return (
      <Box
        sx={{
          margin: '20px 12px 12px 0px',
          borderRadius: '10px',
          padding: '0px 8px 8px 8px',
          width: '100%',
          backgroundColor: 'background.primary'
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography className={classes.typography} variant="h6">
            <b>Khách mời</b>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: buttonColor.backgroundColor,
              cursor: 'pointer',
              '&:hover': {
                textDecoration: 'underline'
              }
            }}
            onClick={() => {
              setOpenDialogViewGuest(true);
            }}
          >
            Xem tất cả
          </Typography>
        </div>
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Typography sx={{ fontSize: 19, fontWeight: 'bold' }}>
              {eventInfo.users_going_count < 0
                ? 0
                : eventInfo.users_going_count}
            </Typography>
            <Typography sx={{ color: '#717171', fontSize: 14 }}>
              SẼ THAM GIA
            </Typography>
          </div>
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Typography sx={{ fontSize: 19, fontWeight: 'bold' }}>
              {eventInfo.users_interested_count < 0
                ? 0
                : eventInfo.users_interested_count}
            </Typography>
            <Typography sx={{ color: '#717171', fontSize: 14 }}>
              QUAN TÂM
            </Typography>
          </div>
        </div>
        <div style={{ width: '100%' }}>
          <Typography className={classes.typography} variant="h6">
            <b>Đi cùng bạn bè</b>
          </Typography>
          <div style={{ padding: '0px 6px' }}>
            <ListButton
              styleHover={{ margin: '4px 0', padding: '4px 0' }}
              item={
                listUserSuggest &&
                listUserSuggest.filter((el: any, index: any) => index < 3 && el)
              }
              typeAction={'action'}
            />
            <ButtonCustom
              label="Nhắn tin cho bạn bè"
              action={() => {
                history.push(`/messages/`);
              }}
            />
          </div>
        </div>
      </Box>
    );
  };
  const renderLocationEvent = (location: any, address: any) => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          margin: '20px 12px 12px 0px',
          borderRadius: '10px',
          padding: '0px 8px 8px 8px',
          width: '100%'
        }}
      >
        <div
          style={{
            width: '100%',
            alignItems: 'center'
          }}
        >
          <Typography
            style={{
              padding: '8px 12px 6px',
              fontWeight: 'bold'
            }}
            variant="h6"
          >
            <b>Địa điểm</b>
          </Typography>
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              padding: '20px',
              border: '1px solid #ced4da',
              borderRadius: '8px',
              flexDirection: 'column'
            }}
          >
            <Location
              locationSelected={location}
              draggable={false}
              IsShowButtonClickMyLocation={false}
            />
          </div>
        </div>
        <Box
          sx={{
            display: 'flex',
            marginTop: '10px',
            color: 'black'
          }}
        >
          <Typography
            sx={{
              fontSize: 15,
              color: '#65676b',
              padding: '8px'
            }}
          >{`Vị trí:  ${
            address !== 'undefined'
              ? address
              : location.lat + ', ' + location.lng
          }`}</Typography>
        </Box>
      </Box>
    );
  };

  const fetchListHostEvent = async (id: any) => {
    let response = await getListHostEvent(id, null);
    if (response.status === 200) {
      setListHostEvent(response.data);
    }
  };
  const handleLikePage = async (id: any, action: any) => {
    try {
      let response: any = await likeFollowPage(id, action);
      if (response?.status === 200 && eventInfo?.id) {
        fetchListHostEvent(eventInfo.id);
      }
    } catch (error) {}
  };

  useEffect(() => {
    if (eventInfo?.id) {
      fetchListHostEvent(eventInfo.id);
    }
  }, [eventInfo]);
  let timeNow: any = new Date();
  let timeGrow: any = new Date(eventInfo?.end_time || eventInfo?.start_time);
  return (
    <Box className={classes.root}>
      <Box
        sx={{
          width: '100%',
          padding: '22px 0px',
          display: 'flex',
          alignItems: 'start'
        }}
      >
        {!isButtonResolution ? (
          <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {eventInfo?.event_relationship?.host_event &&
                renderAddInfoEvent &&
                renderAddInfoEvent()}
              {renderDetailEvent()}
              {renderHostEvent()}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {eventInfo?.location &&
                renderLocationEvent(eventInfo?.location, eventInfo?.address)}
              {renderGuest()}
              {renderGroupSuggest()}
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
              style={{ display: 'flex', flexDirection: 'column', width: '60%' }}
            >
              {renderDetailEvent()}
              {renderHostEvent()}
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                width: '39%'
              }}
            >
              <div style={{ position: 'relative' }}>
                <StickyBox offsetTop={70} offsetBottom={20}>
                  {eventInfo?.event_relationship?.host_event &&
                    renderAddInfoEvent &&
                    renderAddInfoEvent()}
                  {eventInfo?.location &&
                    renderLocationEvent(
                      eventInfo?.location,
                      eventInfo?.address
                    )}
                  {timeNow - timeGrow > 0 ? null : renderGuest()}
                  {timeNow - timeGrow > 0 ? null : renderGroupSuggest()}
                </StickyBox>
              </div>
            </div>
          </div>
        )}
      </Box>
      {openDialogInvite && eventInfo?.id && (
        <DialogInvite
          open={openDialogInvite}
          setOpen={setOpenDialogInvite}
          title="Mời tham gia sự kiện"
          eventId={eventInfo?.id}
        />
      )}
      {openDialogViewGuest ? (
        <DialogViewGuestEvent
          open={openDialogViewGuest}
          setOpen={setOpenDialogViewGuest}
          eventId={eventInfo?.id}
        />
      ) : null}
    </Box>
  );
};

export default EventDetailAbout;
