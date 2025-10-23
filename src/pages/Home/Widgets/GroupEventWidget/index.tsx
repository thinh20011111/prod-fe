import {
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardMedia,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import { useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  respondInvitationEvent,
  respondInvitationHostEvent
} from 'src/apis/socialEvent.api';
import { responseRequestListAccountGroupApi } from 'src/apis/socialGroup';
import {
  default as eventDefault,
  default as groupDefault
} from 'src/assets/images/group_cover.png';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import SocialCutImage from 'src/components/SocialCutImage/SocialCutImage';
import { buttonColor } from 'src/constants/styles';
import {
  saveListEvent,
  saveListEventHost,
  saveListGroup
} from 'src/store/action/saveCacheAction';

const useStyles = makeStyles((theme: Theme) => ({
  rootCard: {
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
    borderRadius: '10px !important',
    display: 'flex',
    alignItems: 'stretch',
    flexDirection: 'column',
    justifyContent: 'space-between'
  }
}));

const Index = props => {
  const { type, listGroup, setListGroup, listEvent, setListEvent } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const history = useHistory();
  const dispatch = useDispatch();

  const [dimensions, setDimensions] = React.useState({
    height: window.innerHeight,
    width: window.innerWidth
  });
  React.useEffect(() => {
    function handleResize() {
      setDimensions({
        height: window.innerHeight,
        width: window.innerWidth
      });
    }

    window.addEventListener('resize', handleResize);
  });

  const handleAction = async action => {
    let response;
    if (type === 'groupInvite') {
      if (action === 'approved') {
        response = await responseRequestListAccountGroupApi(
          listGroup[0]?.group?.id,
          {
            type: 'approved'
          }
        );
      } else if (action === 'rejected') {
        response = await responseRequestListAccountGroupApi(
          listGroup[0]?.group?.id,
          {
            type: 'rejected'
          }
        );
      }
      if (response.status === 200) {
        setListGroup([]);
        dispatch(saveListGroup([]));
      }
    } else if (type === 'eventInvite') {
      if (listEvent[0]?.event?.event_relationship?.invitation_host_event) {
        if (action === 'approved') {
          response = await respondInvitationHostEvent(listEvent[0]?.event?.id, {
            status: 'approved'
          });
        } else if (action === 'rejected') {
          response = await respondInvitationHostEvent(listEvent[0]?.event?.id, {
            status: 'rejected'
          });
        }
      } else {
        if (action === 'going') {
          response = await respondInvitationEvent(listEvent[0]?.event?.id, {
            status: 'going'
          });
        } else if (action === 'interested') {
          response = await respondInvitationEvent(listEvent[0]?.event?.id, {
            status: 'interested'
          });
        } else if (action === 'rejected') {
          response = await respondInvitationEvent(listEvent[0]?.event?.id, {
            status: 'rejected'
          });
        }
      }
      if (response.status === 200) {
        setListEvent([]);
        dispatch(saveListEvent([]));
        dispatch(saveListEventHost([]));
      }
    }
  };

  const renderWidget = (
    link,
    icon,
    alt,
    title,
    image,
    name,
    secondaryText,
    actionType
  ) => {
    return (
      <Card
        classes={{ root: classes.rootCard }}
        sx={{ width: dimensions.width * 0.2, maxWidth: 360, minWidth: 300 }}
      >
        <CardActionArea onClick={() => history.push(link)}>
          <div
            style={{
              fontSize: '15px',
              fontWeight: '600',
              padding: 10,
              display: 'flex'
            }}
          >
            <SocialCutImage
              item={{ positionY: icon?.positionY, positionX: icon?.positionX }}
              image={
                'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/uploads/menu/IconMenu.png'
              }
              alt={alt}
            />
            <div
              style={{ fontSize: 13, display: 'flex', alignItems: 'center' }}
            >
              {title}
            </div>
          </div>
          <CardMedia
            component="img"
            height="146"
            image={image}
            alt="green iguana"
          />
          <CardContent>
            <Typography style={{ fontSize: 14, fontWeight: 500 }}>
              {name}
            </Typography>
            <Typography style={{ fontSize: 12, color: '#65676b' }}>
              {secondaryText}
            </Typography>
          </CardContent>
        </CardActionArea>
        {actionType === 'group' ? (
          <CardActions sx={{ justifyContent: 'right' }}>
            <ButtonInherit
              action={() => handleAction('approved')}
              label={
                <Typography sx={{ fontSize: '13px', fontWeight: '500' }}>
                  Chấp nhận
                </Typography>
              }
              color={buttonColor.backgroundColor}
            />
            <ButtonInherit
              action={() => handleAction('rejected')}
              label={
                <Typography sx={{ fontSize: '13px', fontWeight: '500' }}>
                  Xóa
                </Typography>
              }
            />
          </CardActions>
        ) : actionType === 'event' ? (
          listEvent[0]?.event?.event_relationship?.invitation_host_event ? (
            <CardActions sx={{ justifyContent: 'right' }}>
              <ButtonInherit
                action={() => handleAction('approved')}
                label={'Chấp nhận'}
                color={buttonColor.backgroundColor}
              />
              <ButtonInherit
                action={() => handleAction('rejected')}
                label={'Xóa'}
              />
            </CardActions>
          ) : (
            <CardActions sx={{ justifyContent: 'center' }}>
              <IconButtonOptions
                optionCheckDefault={
                  listEvent[0]?.event?.event_relationship.status
                }
                name={
                  listEvent[0]?.event?.event_relationship.status === ''
                    ? 'Quan tâm'
                    : listEvent[0]?.event?.event_relationship.status === 'going'
                    ? 'Sẽ tham gia'
                    : 'Quan tâm'
                }
                startIcon={
                  listEvent[0]?.event?.event_relationship.status
                    ? 'fa-light fa-circle-check'
                    : 'fa-light fa-star'
                }
                startIconStyle={{
                  fontSize: '16px',
                  color:
                    listEvent[0]?.event?.event_relationship.status === ''
                      ? theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                      : buttonColor.backgroundColor,
                  margin: '0px 5px'
                }}
                styleNameButton={{
                  color:
                    listEvent[0]?.event?.event_relationship.status === ''
                      ? theme.palette.mode === 'dark'
                        ? '#fff'
                        : '#050505'
                      : buttonColor.backgroundColor
                }}
                icon={
                  <i
                    style={{
                      fontSize: '16px',
                      color:
                        listEvent[0]?.event?.event_relationship.status === ''
                          ? theme.palette.mode === 'dark'
                            ? '#fff'
                            : '#050505'
                          : buttonColor.backgroundColor
                    }}
                    className="fa-solid fa-caret-down"
                  ></i>
                }
                openPopup={true}
                style={{
                  width: '100%'
                  // backgroundColor: '#e7f3ff'
                }}
                options={[
                  [
                    {
                      id: '',
                      label: 'Không tham gia',
                      action: () => handleAction('rejected'),
                      checkbox: true
                    },
                    {
                      id: 'going',
                      label: 'Sẽ tham gia',
                      action: () => handleAction('going'),
                      checkbox: true
                    },
                    {
                      id: 'interested',
                      label: 'Quan tâm',
                      action: () => handleAction('interested'),
                      checkbox: true
                    }
                  ]
                ]}
                styleListMenu={{ minWidth: '280px' }}
              />
            </CardActions>
          )
        ) : null}
      </Card>
    );
  };

  return type === 'groupInvite'
    ? renderWidget(
        '/groups/request',
        { positionY: -35 },
        'group response',
        listGroup[0]?.role === 'admin'
          ? 'Mời làm Quản trị viên nhóm'
          : listGroup[0]?.role === 'moderator'
          ? 'Mời làm Người kiểm duyệt nhóm'
          : 'Lời mời Tham gia nhóm',
        listGroup[0]?.group?.banner?.show_url ||
          listGroup[0]?.group?.banner?.preview_url ||
          groupDefault,
        listGroup[0]?.group?.title,
        listGroup[0]?.group?.member_count
          ? `${listGroup[0]?.group?.member_count} thành viên`
          : '0 thành viên',
        'group'
      )
    : type === 'eventInvite'
    ? renderWidget(
        listEvent[0]?.event?.event_relationship?.invitation_host_event
          ? 'events/invites?q=host'
          : 'events/invites?q=invite',
        { positionY: -633 },
        'event response',
        listEvent[0]?.event?.event_relationship?.invitation_host_event
          ? 'Lời mời Đồng tổ chức sự kiện'
          : 'Lời mời Tham gia sự kiện',
        listEvent[0]?.event?.banner?.show_url ??
          listEvent[0]?.event?.banner?.preview_url ??
          eventDefault,
        listEvent[0]?.event?.title,
        listEvent[0]?.event?.users_going_count
          ? `${listEvent[0]?.event?.users_going_count} người sẽ tham gia · ${
              listEvent[0]?.event?.users_interested_count
                ? listEvent[0]?.event?.users_interested_count
                : 0
            } người quan tâm`
          : null,
        'event'
      )
    : null;
};

export default Index;
