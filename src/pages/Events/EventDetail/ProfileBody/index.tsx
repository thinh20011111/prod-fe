import { Theme } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';

import { useRouteMatch } from 'react-router-dom';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import DetailPhoto from 'src/pages/User/ProfileBody/DetailPhoto/Index';
import EventDetailDiscussion from './EventDetailTab/DetailEventDiscussion';
import EventDetailAbout from './EventDetailTab/DetailEventIntro/DetailEventIntro';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { checkUnmountDetailEvent } from 'src/store/action/socialEventAction';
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
        marginBottom: 20
      }
    }),
  { index: 1 }
);

function Index(props) {
  const {
    refScroll,
    keyTab,
    eventInfo,
    renderDetailEvent,
    renderAddInfoEvent,
    listUserSuggest,
    listGroup,
    setOpenDialogShareToGroup,
    setShareTo
  } = props;
  const classes = useStyles();
  const match: any = useRouteMatch();
  const dispatch = useDispatch();

  const isCheckShowEmpty = useSelector(
    (state: any) => state.eventReducer.isCheckShowEmptyLayout
  );
  const renderBody = (keyTab: any) => {
    let result: any = null;
    switch (keyTab) {
      case 'about': {
        result = (
          <div style={{ width: '100%' }}>
            <EventDetailAbout
              eventInfo={eventInfo?.info}
              renderAddInfoEvent={renderAddInfoEvent}
              renderDetailEvent={renderDetailEvent}
              listUserSuggest={listUserSuggest}
              listGroup={listGroup}
              setOpenDialogShareToGroup={setOpenDialogShareToGroup}
              setShareTo={setShareTo}
            />
          </div>
        );
        break;
      }
      case 'video': {
        result = (
          <div style={{ width: '100%' }}>
            <DetailPhoto eventId={eventInfo?.info?.id} />
          </div>
        );
        break;
      }
      case 'file': {
        result = (
          <div style={{ width: '100%' }}>
            <DetailPhoto eventId={eventInfo?.info?.id} />
          </div>
        );
        break;
      }
      default:
        if (match.params?.id) {
          result = (
            <div style={{ width: '100%' }}>
              <EventDetailDiscussion
                eventInfo={eventInfo?.info}
                refScroll={refScroll}
                renderAddInfoEvent={renderAddInfoEvent}
                renderDetailEvent={renderDetailEvent}
              />
            </div>
          );
        }
        break;
    }
    return result;
  };
  React.useEffect(() => {
    return () => {
      //khi component bị unmount.
      dispatch(checkUnmountDetailEvent());
    };
  }, []);
  return (
    <div className={classes.root}>
      <div className={classes.feed}>
        {!isCheckShowEmpty ? (
          <SocialEmptyLayout
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
      bạn đang cố mở có chính xác không."
            styles={{ left: '0px' }}
          />
        ) : (
          renderBody(keyTab.id)
        )}
      </div>
    </div>
  );
}

export default Index;
