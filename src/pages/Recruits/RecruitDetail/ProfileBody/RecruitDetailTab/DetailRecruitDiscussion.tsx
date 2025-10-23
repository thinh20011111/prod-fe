import React from 'react';
import { Theme, Typography, LinearProgress, Box } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { boxShadowCardEdit, buttonColor } from 'src/constants/styles';
import { useMatchMedia } from 'src/common/useMatchMedia';
import { useSelector } from 'react-redux';
import { LinearProgressProps } from '@material-ui/core';
import Feed from 'src/components/Feed/Index';
import { resetActivities } from 'src/store/action/socialPostAction';
import { useDispatch } from 'react-redux';
import StickyBox from 'react-sticky-box';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  wrapContent: {
    backgroundColor: '#fff',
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
    marginTop: '20px',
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

function LinearProgressWithLabel(
  props: LinearProgressProps & { value: number } & { total: number } & {
    completed: number;
  }
) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'start',
        padding: '0px 5px'
      }}
    >
      <Box sx={{ margin: '8px 0px' }}>
        <Typography variant="caption">
          <b>Đã hoàn tất được {`${props.completed}/${props.total}`}</b>
        </Typography>
      </Box>
      <Box sx={{ width: '100%', mr: 1 }}>
        <LinearProgress
          sx={{
            borderRadius: '15px',
            height: '10px',
            backgroundColor: '#aba2ff',
            '& .MuiLinearProgress-bar': {
              backgroundColor: buttonColor.backgroundColor
            }
          }}
          variant="determinate"
          {...props}
        />
      </Box>
    </Box>
  );
}

const RecruitDetailDiscussion = (props: any) => {
  const classes = useStyles();
  const { recruitInfo, refScroll, renderAddInfoRecruit,
    // renderDetailRecruit
  } =
    props;
  const isButtonResolution = useMatchMedia('(min-width:1247px)', true);
  const dispatch = useDispatch();

  const hasScroll = useSelector(
    (state: any) => state.settingReducer?.hasScroll
  );
  let activities =
    useSelector((state: any) => {
      return state.socialPostReducer.activities;
    }) || [];
  let hasMore = useSelector((state: any) => {
    return state.socialPostReducer?.hasMore;
  });
  let checkLoadMore = useSelector((state: any) => {
    return state.socialPostReducer?.checkLoadMore;
  });
  const [loadMoreData, setLoadMoreData] = React.useState(false as any);

  React.useEffect(() => {
    let heightClient = document.body.clientHeight;
    let heightFeed: any = document.getElementById('feed')?.offsetHeight;
    if (
      heightClient > heightFeed &&
      hasMore &&
      hasScroll !== true &&
      activities?.length
    ) {
      setLoadMoreData(pre => !pre);
    }
  }, [hasMore, activities?.length, hasScroll, checkLoadMore]);

  const renderDiscussion = () => {
    return (
      <div id="feed">
        <Feed
          loadMoreData={loadMoreData}
          style={{ width: 'calc(100% - 360px)', maxWidth: 'none' }}
          type={'project'}
          idProject={recruitInfo?.id}
          refScroll={refScroll}
        />
      </div>
    );
  };

  React.useEffect(() => {
    return () => {
      dispatch(resetActivities());
    };
  }, []);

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
              {renderAddInfoRecruit && renderAddInfoRecruit()}
              {/* {renderDetailRecruit()} */}
              {renderDiscussion()}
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
              {renderDiscussion()}
            </div>
            <div style={{ position: 'relative', width: '39%' }}>
              <StickyBox offsetTop={20} offsetBottom={20}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  {/* {renderDetailRecruit()} */}
                  {renderAddInfoRecruit && renderAddInfoRecruit()}
                </div>
              </StickyBox>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecruitDetailDiscussion;
