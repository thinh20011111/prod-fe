import { Box, Theme, Typography } from '@mui/material';import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import { useSelector } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import { deleteAllHistorySearch } from 'src/apis/socialUser';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import DiaryCommon from './DiaryCommon';
import DiaryHistoryGroup from './DiaryHistoryGroup';
import DiaryHistoryPageLikes from './DiaryHistoryPageLikes';
import DiaryHistoryPost from './DiaryHistoryPost';
import DiaryHistorySearch from './DiaryHistorySearch';
import DiaryTags from './DiaryTags';
import { buttonColor } from 'src/constants/styles';
import DiaryReactionsLogs from './DiaryReactionsLogs';
import DiaryStatusLogs from './DiaryStatusLogs';
import { getStatusLogs, deletePostApi } from 'src/apis/socialPost.api';
import DiaryBookMark from './DiaryBookMark';
import StatusBookMarkLog from './StatusBookMarkLog';
import BookMarkCollectionLog from './BookMarkCollectionLog';
import PagesLogs from './PagesLogs';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        display: 'flex',
        marginTop: 20,
        marginBottom: 20,
        width: '100%',
        justifyContent: 'center'
      },
      coverWidgets: {
        width: '100%',
        height: '100%'
      },
      feed: {
        width: '66%',
        padding: '0px 10px',
        [theme.breakpoints.down('xl')]: {
          width: '66%'
        },
        borderRadius: '10px'
      },
      feedPreview: {
        width: '65%',
        padding: '0px 10px',
        [theme.breakpoints.down('xl')]: {
          width: '90%'
        },
        background: '#fff',
        borderRadius: '10px'
      },
      pageList: {
        width: '100%',
        [theme.breakpoints.down('xl')]: {
          // margin: '0px 45px 0px 50px'
        }
      },
      pageDiscover: {
        width: '100%',
        margin: '0px 50px',
        [theme.breakpoints.down('xl')]: {
          margin: '0px 50px 0px 50px'
        }
      },
      pageInvites: {
        width: '45vw',
        padding: '0px 10px',
        [theme.breakpoints.down('xl')]: {
          width: '60%'
        },
        display: 'flex',
        flexDirection: 'column'
      },
      topVisibility: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        margin: '10px 0'
      }
    }),
  { index: 1 }
);

const SettingsCenter = () => {
  const match = useRouteMatch();
  const classes = useStyles();

  const meInfo = useSelector((state: any) => state.meReducer.info) || {};
  const handleDeleteAllHistory = async () => {
    let res = await deleteAllHistorySearch();
    if (res.status === 200) window.location.reload();
  };
  const renderContent = (text: any = null, component: any) => {
    return (
      <Box
        className={classes.pageDiscover}
        style={{ display: 'flex', justifyContent: 'center' }}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            maxWidth: '850px'
          }}
        >
          <Typography fontWeight={700} sx={{ fontSize: '18px' }}>
            {text}
          </Typography>
          {component}
        </div>
      </Box>
    );
  };
  const renderSettingsCenter = () => {
    let { key, id } = match.params as any;

    switch (key) {
      case 'common': {
        switch (id) {
          case 'historyPost': {
            return renderContent(
              'Lịch sử xem bài viết',
              <DiaryHistoryPost meInfo={meInfo} />
            );
          }
          case 'historySearch': {
            return (
              <div
                className={classes.pageDiscover}
                style={{ display: 'flex', justifyContent: 'center' }}
              >
                <div
                  style={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    maxWidth: '850px'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <Typography variant="h5" fontWeight={700} sx={{}}>
                      Lịch sử tìm kiếm
                    </Typography>
                    <div
                      style={{
                        color: buttonColor.backgroundColor,
                        cursor: 'pointer'
                      }}
                      onClick={() => handleDeleteAllHistory()}
                    >
                      Xóa tất cả lịch sử
                    </div>
                  </div>
                  <DiaryHistorySearch meInfo={meInfo} />
                </div>
              </div>
            );
          }
          case 'historyGroup': {
            return renderContent(
              'Nhóm bạn đã tìm kiếm',
              <DiaryHistoryGroup meInfo={meInfo} />
            );
          }
          case 'historyPageLikes': {
            return renderContent(
              'Trang, lượt thích Trang và sở thích',
              <DiaryHistoryPageLikes meInfo={meInfo} />
            );
          }
          case 'comments': {
            return renderContent(
              'Bình luận',
              <DiaryStatusLogs
                meInfo={meInfo}
                getData={getStatusLogs}
                unItem={deletePostApi}
                params={{ status_type: 'comments' }}
              />
            );
          }
          case 'reactions_logs': {
            renderContent(
              'Lượt thích và cảm xúc',
              <DiaryReactionsLogs meInfo={meInfo} />
            );
          }
          case 'all_status_logs': {
            return renderContent(
              'Bài viết, lượt checkin, ảnh và video của bạn',
              <DiaryStatusLogs
                meInfo={meInfo}
                getData={getStatusLogs}
                unItem={deletePostApi}
                params={{ status_type: 'all_status_logs' }}
              />
            );
          }
          case 'other_timelines_status': {
            return renderContent(
              'Bài viết của bạn trên dòng thời gian của người khác',
              <DiaryStatusLogs
                meInfo={meInfo}
                getData={getStatusLogs}
                unItem={deletePostApi}
                params={{ status_type: 'other_timelines_statuses' }}
              />
            );
          }
          case 'your_timelines_statuses': {
            return renderContent(
              'Bài viết người khác đăng lên bảng feed của bạn',
              <DiaryStatusLogs
                meInfo={meInfo}
                getData={getStatusLogs}
                unItem={deletePostApi}
                params={{ status_type: 'your_timelines_statuses' }}
              />
            );
          }
          case 'livestream': {
            return renderContent(
              'Livestream',
              <DiaryStatusLogs
                meInfo={meInfo}
                getData={getStatusLogs}
                unItem={deletePostApi}
                params={{ status_type: 'livestream' }}
              />
            );
          }
          case 'status_mentions': {
            return renderContent(
              'Bài viết và bình luận có gắn thẻ bạn',
              <DiaryStatusLogs
                meInfo={meInfo}
                getData={getStatusLogs}
                unItem={deletePostApi}
                params={{ status_type: 'status_mentions' }}
              />
            );
          }
          case 'media_mentions': {
            return renderContent(
              'Ảnh và video có gắn thẻ bạn',
              <DiaryStatusLogs
                meInfo={meInfo}
                getData={getStatusLogs}
                unItem={deletePostApi}
                params={{ status_type: 'media_mentions' }}
              />
            );
          }
        }
        return renderContent('', <DiaryCommon />);
      }
      case 'tags': {
        return renderContent('', <DiaryTags meInfo={meInfo} />);
      }
      case 'bookmark': {
        return renderContent('', <DiaryBookMark meInfo={meInfo} />);
      }
      case 'status_bookmarks_logs': {
        return renderContent(
          'Mục bạn đã lưu',
          <StatusBookMarkLog meInfo={meInfo} />
        );
      }
      case 'bookmark_collections_logs': {
        return renderContent(
          'Bộ sưu tập',
          <BookMarkCollectionLog meInfo={meInfo} />
        );
      }
      case 'pages_logs': {
        return renderContent('Trang', <PagesLogs meInfo={meInfo} />);
      }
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
  return <div className={classes.root}>{renderSettingsCenter()}</div>;
};

export default SettingsCenter;
