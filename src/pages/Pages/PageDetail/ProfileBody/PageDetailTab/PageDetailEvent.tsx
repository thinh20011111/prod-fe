import {
  Box,
  CardContent,
  CardMedia,
  Link,
  Skeleton,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useHistory } from 'react-router-dom';
import {
  getCalendarEventApi,
  getPageDetailEvent
} from 'src/apis/socialEvent.api';
import { formatDateTimeToStringDateTime } from 'src/common/string';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll';
import { boxShadowCardEdit } from 'src/constants/styles';
import pageProfile from 'src/assets/images/pages_profile.png';
import imageDefault from 'src/assets/images/pages_profile.png';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 30,
    padding: '20px',
    width: '100%'
  },
  wrapHeader: {
    borderRadius: 10,
    padding: '10px 10px 20px 10px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    ...boxShadowCardEdit,
    width: '100%'
  },
  typography: {
    margin: 10,
    marginBottom: 0,
    fontWeight: 'bold'
  },
  rootCard: {
    border:
      theme.palette.mode === 'dark'
        ? '1px solid #ffffff35'
        : '1px solid rgba(0,0,0,0.1)',
    boxShadow: 'none !important',
    borderRadius: '10px !important',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    cursor: 'pointer'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  }
}));

interface Props {
  rolePreviewEdit: RolePreviewEdit;
  idPage: any;
}

const PageDetailEvent = (props: Props) => {
  const classes = useStyles();
  const { rolePreviewEdit, idPage } = props;
  const [allDataInfinity, setAllDataInfinity] = React.useState<any>([]);

  const history = useHistory();

  const renderCardEvent = (
    event: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
    return (
      <div style={{ width: '100%', height: '100%' }}>
        <div className={classes.rootCard}>
          <Box sx={{ height: '82%' }}>
            <div
              style={{
                paddingBottom: '8px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
              onClick={() => history.push(`/event/${event.id}/about`)}
            >
              <CardMedia
                component="img"
                height="140"
                image={event?.banner ? event.banner.preview_url : imageDefault}
                sx={{ minHeight: 140, borderRadius: '8px' }}
              />
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0px 10px 0px 10px',
                  '&:hover': {
                    backgroundColor: 'transparent'
                  },
                  '& .MuiCardContent-root': {
                    height: '100%'
                  },
                  height: '100%',
                  width: '100%'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '0px 0px 0px 8px',
                    width: '100%'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      width: '100%'
                    }}
                  >
                    <Typography
                      variant="body2"
                      fontWeight={500}
                      color="text.secondary"
                    >
                      {!!event?.start_time &&
                        formatDateTimeToStringDateTime(event?.start_time, true)}
                    </Typography>
                    <Tooltip title={event?.title}>
                      <Typography
                        gutterBottom
                        variant="h5"
                        component="div"
                        className={classes.lineClamp}
                        style={{
                          fontSize: 22,
                          width: '100%'
                        }}
                      >
                        {event?.title}
                      </Typography>
                    </Tooltip>
                  </div>
                  <div style={{ display: 'flex' }}>
                    <Typography variant="body2">
                      {event?.event_type ? event.event_type : null}
                    </Typography>
                    <Typography variant="body2">
                      {event?.users_going_count} người quan tâm ·
                      {event?.users_interested_count} người sẽ tham gia
                    </Typography>
                    <Typography variant="body2"></Typography>
                  </div>
                </div>
              </CardContent>
            </div>
          </Box>
        </div>
      </div>
    );
  };

  const renderSocialInfinityScroll = (apiData, params, textNoData) => {
    return (
      <SocialInfinityScroll
        typeEvent="eventDetail"
        setAllDataInfinity={setAllDataInfinity}
        renderItem={(event: any) =>
          renderCardEvent(
            event,
            { style: { width: '74%' } },
            {
              options: '',
              styleListMenu: { width: '328px' }
            }
          )
        }
        limit={10}
        typeLoadMore="maxId"
        apiGetData={apiData}
        params={params}
        sm={12}
        lg={4}
        xl={4}
        md={6}
        styleRoot={{ boxSizing: 'border-box' }}
        noData={
          <>
            <img
              src={pageProfile}
              style={{ height: 112, width: 112 }}
              alt=""
            ></img>
            <Typography
              className={classes.typography}
              sx={{
                fontSize: 20,
                fontWeight: 'bold',
                color: '#65676b',
                marginLeft: '5px'
              }}
            >
              {textNoData}
            </Typography>{' '}
          </>
        }
        loader={
          <Skeleton
            animation="wave"
            height={50}
            width="100%"
            sx={{ bgcolor: '#f0f0f0' }}
          />
        }
      />
    );
  };

  return (
    <Box className={classes.root}>
      <Box
        className={classes.wrapHeader}
        sx={{ flexDirection: 'column', backgroundColor: 'background.primary' }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            padding: '10px 10px 30px 10px'
          }}
        >
          <Typography className={classes.typography} sx={{ fontSize: 20 }}>
            <b>Sự kiện sắp tới</b>
          </Typography>
          {rolePreviewEdit.role && (
            <Typography
              className={classes.typography}
              sx={{ fontSize: 16, cursor: 'pointer' }}
            >
              <Link
                underline="hover"
                onClick={() => {
                  history.push(`/events/create/offline?${idPage}`);
                }}
              >
                Tạo sự kiện mới.
              </Link>
            </Typography>
          )}
        </div>
        {idPage &&
          renderSocialInfinityScroll(
            getPageDetailEvent,
            { time: 'upcoming', page_id: idPage },
            'Không có sự kiện sắp tới'
          )}
      </Box>

      <Box
        className={classes.wrapHeader}
        sx={{ flexDirection: 'column', backgroundColor: 'background.primary' }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            padding: '10px 10px 30px 10px'
          }}
        >
          <Typography className={classes.typography} sx={{ fontSize: 20 }}>
            <b>Sự kiện đã qua</b>
          </Typography>
        </div>
        {idPage &&
          renderSocialInfinityScroll(
            getCalendarEventApi,
            { time: 'past', page_id: idPage },
            'Không có sự kiện đã qua'
          )}
      </Box>
    </Box>
  );
};

export default PageDetailEvent;
