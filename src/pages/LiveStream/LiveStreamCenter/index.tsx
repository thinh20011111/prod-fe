import {
  Box,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Grid,
  Theme,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import { PATHS } from 'src/constants/paths';
import { buttonColor } from 'src/constants/styles';
import LiveStreamCreate from 'src/pages/LiveStream/LiveStreamCenter/LiveStreamCreate';
import { typeLiveStream } from 'src/store/action/socialLiveStreamAction';
const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        marginTop: 20,
        marginBottom: 20,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      },
      styleGirdRoot: {
        width: '100%',
        height: '100%',
        opacity: '1',
        padding: ' 20px 40px '
      },
      styleCardRoot: {
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        marginTop: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        flexDirection: 'column',
        marginRight: '30px'
      },
      styleCardChild_1: {
        width: '100%',
        height: '100%',
        border: 'none',
        boxShadow: 'none !important'
      },
      styleCardContent: {
        paddingTop: '0px !important',
        paddingBottom: '10px',
        display: 'flex',
        flexDirection: 'column'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '2',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      },
      subText: {
        display: 'flex',
        alignItems: 'baseline',
        marginTop: '20px'
      },
      itemFlex: {
        display: 'flex',
        alignItems: 'center'
      },
      textLive: {
        color: theme.palette.mode === 'dark' ? '#fffff' : '#050505'
      },
      boxSession: {
        width: '100%',
        backgroundColor: theme.palette.mode === 'dark' ? '#1e1e1e' : '#ffffff',
        borderRadius: '4px',
        marginTop: '50px',
        marginBottom: '30px',
        padding: '18px !important'
      },
      subOption: {
        textAlign: 'center',
        marginTop: '40px'
      }
    }),
  { index: 1 }
);

const LiveStreamCenter = (props: any) => {
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const history = useHistory();
  const match = useRouteMatch<any>();
  const classes = useStyles();
  const theme = useTheme();
  const dispatch = useDispatch();
  const [sessionSelected, setSessionSelected] =
    React.useState<any>('live_pending');

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();
  let pageId: any = query.get('page');

  const optionLive = [
    {
      id: 'live_stream',
      text: 'Phát trực tiếp',
      icon: 'fa-light fa-video',
      subText: [
        {
          icon: 'fa-light fa-user-group',
          title: 'Phát trực tiếp một mình hoặc cùng với người khác'
        },
        {
          icon: 'fa-light fa-clock',
          title: 'Phát trực tiếp ngay hoặc tự động phát trong vòng 24 giờ'
        },
        {
          icon: 'fa-light fa-clock',
          title: 'Thêm công cụ tương tác để thu hút đối tượng'
        }
      ]
    },
    {
      id: 'live_game',
      text: 'Phát trực tiếp game',
      icon: 'fa-light fa-video',
      subText: [
        {
          icon: 'fa-light fa-user-group',
          title: 'Phát trực tiếp một mình hoặc cùng với người khác'
        },
        {
          icon: 'fa-light fa-clock',
          title: 'Phát trực tiếp ngay hoặc tự động phát trong vòng 24 giờ'
        },
        {
          icon: 'fa-light fa-clock',
          title: 'Thêm công cụ tương tác để thu hút đối tượng'
        }
      ]
    },
    {
      id: 'live_marketplace ',
      text: 'Phát trực tiếp bán hàng',
      icon: 'fa-light fa-calendar-star',
      subText: [
        {
          icon: 'fa-light fa-calendar-days',
          title: 'Mọi người có thể phản hồi về sự kiện của bạn'
        },
        {
          icon: 'fa-light fa-film',
          title: 'Video trực tiếp của bạn sẽ hiển thị ở nhiều nơi hơn'
        },
        {
          icon: 'fa-light fa-bell',
          title: 'Chúng tôi sẽ gửi cho bạn lời nhắc về sự kiện'
        }
      ]
    }
  ];

  const optionSessions = [
    {
      id: 'live_pending',
      label: 'Buổi phát trực tiếp đang diễn ra'
    },
    {
      id: 'live_calander',
      label: 'Buổi phát trực tiếp theo lịch'
    }
  ];

  const renderCard = (item, index) => {
    return (
      <Grid item md={4} key={index} xs={12}>
        <Card className={classes.styleCardRoot}>
          <Card className={classes.styleCardChild_1}>
            <CardHeader
              avatar={
                <IconButtonOptions
                  icon={
                    <i
                      className={item?.icon}
                      style={{
                        color: '#fff',
                        fontSize: 20,
                        margin: '0px 4px 0px 4px'
                      }}
                    ></i>
                  }
                  style={{
                    width: '60px',
                    display: 'flex',
                    alignItems: 'center',
                    height: '60px',
                    borderRadius: '50%',
                    backgroundColor:
                      item.id === 'live_stream'
                        ? '#f0284a'
                        : buttonColor.backgroundColor
                  }}
                  action={() => {}}
                ></IconButtonOptions>
              }
            />
            <CardContent className={classes.styleCardContent}>
              <Typography
                fontSize="17px"
                fontWeight="500"
                sx={{
                  color: theme.palette.mode === 'dark' ? '#fffff' : '#050505'
                }}
              >
                {item?.text}
              </Typography>
              {item?.subText?.map(el => (
                <Box className={classes.subText}>
                  <i className={el.icon} style={{ marginRight: '10px' }}></i>
                  <Typography>{el?.title}</Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
          <CardActions>
            <ButtonInherit
              color="#E7F3FF"
              style={{
                width: '100%',
                height: '40px',
                fontSize: 14,
                marginTop: '10px',
                color: '#187bf2'
              }}
              label="Chọn"
              action={() => {
                if (pageId) {
                  history.push(`/live/create?page=${pageId}`);
                } else {
                  history.push('/live/create');
                }
                dispatch(typeLiveStream(item.id));
              }}
            />
          </CardActions>
        </Card>
      </Grid>
    );
  };
  return match.path === PATHS.LIVESTREAM ? (
    <Box className={classes.styleGirdRoot}>
      <Box className={classes.root}>
        <Box>
          <Typography
            fontSize="28px"
            fontWeight="bold"
            className={classes.textLive}
          >
            {meInfo.display_name} ơi, chào mừng bạn quay lại
          </Typography>
          <Typography
            fontSize="17px"
            className={classes.textLive}
            sx={{ opacity: '0.8' }}
          >
            Bạn có thể dễ dàng phát trực tiếp chỉ với vài bước đơn giản
          </Typography>
        </Box>
        <Grid container spacing={2} sx={{ marginTop: '30px' }}>
          {optionLive?.map((item: any, index) => renderCard(item, index))}
        </Grid>
        <Box className={classes.boxSession}>
          <Box>
            {optionSessions?.map((option: any, index) => (
              <ButtonInherit
                key={option.id}
                label={option.label}
                style={{
                  borderRadius: '20px',
                  backgroundColor:
                    option.id === sessionSelected ? '#e7f3ff' : '#e4e6eb',
                  color: option.id === sessionSelected ? '#187bf2' : '#000'
                }}
                action={() => setSessionSelected(option.id)}
              />
            ))}
          </Box>
          <Box className={classes.subOption}>
            <i
              className="fa-light fa-video"
              style={{
                width: '60px',
                height: '60px',
                backgroundColor:
                  theme.palette.mode === 'dark' ? '#fffff' : '#ccc',
                fontSize: '20px',
                padding: '21px',
                borderRadius: '50%'
              }}
            ></i>
            <Typography sx={{ marginTop: '10px' }}>
              {sessionSelected === 'live_pending'
                ? ' Bạn chưa có video trực tiếp nào'
                : 'Bạn chưa lên lịch cho video trực tiếp hoặc sự kiện nào'}
            </Typography>
            <Typography sx={{ fontSize: '14px', opacity: '0.8' }}>
              {sessionSelected === 'live_pending'
                ? ' Bạn đang tìm buổi phát trực tiếp? Hãy thử trang khác nhé.'
                : 'Thử phát trực tiếp hoặc lên lịch cho một buổi phát trực tiếp trong tương lai.'}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  ) : match.path === PATHS.LIVESTREAM_CREATE ||
    match.path === PATHS.LIVESTREAM_REALTIME ? (
    <Grid container className={classes.styleGirdRoot}>
      <LiveStreamCreate pageId={pageId} meInfo={meInfo} />
    </Grid>
  ) : null;
};

export default LiveStreamCenter;
