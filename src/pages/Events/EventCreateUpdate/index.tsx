import * as React from 'react';
import { makeStyles } from '@mui/styles';
import {
  Theme,
  Typography,
  Card,
  CardActions,
  CardActionArea
} from '@mui/material';

import { useDispatch } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import EventPreview from './EventPreview';
import { eventPreview } from 'src/store/action/socialEventAction';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '0px 10px 70px 10px',
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '100%'
    // marginTop: 10
  },
  textHelp: {
    color: '#65676b',
    fontSize: 11,
    fontFamily: 'inherit'
  },
  noOptionsText: {
    fontSize: '15px',
    margin: '5px',
    display: 'flex',
    justifyContent: 'center',
    color: '#8a8d91'
  },
  feedPreview: {
    width: '100%',
    padding: '10px',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    borderRadius: '10px'
  }
}));

const EventCreateUpdate = props => {
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();
  const match: any = useRouteMatch();
  const createEvent = [
    // {
    //   icon: 'fa-light fa-globe',
    //   title: 'Online',
    //   description:
    //     'Chat video bằng Phòng họp mặt trên EMSO Chat, phát trực tiếp bằng EMSO Live hoặc thêm liên kết bên ngoài.',
    //   action: () => history.push('/events/create/online')
    // },
    {
      icon: 'fa-solid fa-user-group',
      title: 'Gặp mặt trực tiếp',
      description: 'Họp mặt với mọi người ở một nơi cụ thể.',
      action: () => {
        history.push('/events/create/offline');
        dispatch(eventPreview({}));
      }
    }
  ];

  const renderCard = (option: any, index: any) => {
    return (
      <Card
        key={index}
        sx={{
          margin: '8px',
          borderRadius: '12px',
          width: '200px'
        }}
      >
        <CardActionArea sx={{ height: '100%' }} onClick={option.action}>
          <CardActions
            sx={{
              display: 'flex',
              justifyContent: 'start',
              flexDirection: 'column',
              padding: '30px 16px',
              height: '100%'
            }}
          >
            <i
              className={option.icon}
              style={{
                fontSize: 24,
                borderRadius: '50%',
                backgroundColor: '#e4e6eb',
                height: '60px',
                width: '60px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            ></i>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                paddingTop: '12px'
              }}
            >
              <Typography
                align="center"
                sx={{
                  fontWeight: 500,
                  display: 'flex',
                  justifyContent: 'center'
                }}
              >
                {option.title}
              </Typography>
              <Typography
                align="center"
                sx={{ display: 'flex', justifyContent: 'center', fontSize: 15 }}
              >
                {option.description}
              </Typography>
            </div>
          </CardActions>
        </CardActionArea>
      </Card>
    );
  };

  const renderPreviewCreateEvent = () => {
    let { key } = match.params;
    switch (key) {
      case 'offline':
        return (
          <div className={classes.feedPreview}>
            <EventPreview />
          </div>
        );

      case undefined:
        return (
          <div
            style={{
              width: '100%',
              justifyContent: 'center',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
              Tạo sự kiện
            </Typography>
            <div
              style={{
                display: 'flex',
                margin: '8px'
              }}
            >
              {createEvent.map((el: any, index) => renderCard(el, el?.icon))}
            </div>
          </div>
        );
      default:
        return (
          <SocialEmptyLayout
            icon="fa-light fa-link"
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
    bạn đang cố mở có chính xác không."
          />
        );
    }
  };

  return (
    <div
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        height: '100%'
      }}
    >
      {renderPreviewCreateEvent()}
    </div>
  );
};

export default EventCreateUpdate;
