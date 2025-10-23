import { Theme } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import DetailArtistOfPage from 'src/pages/MusicSpace/MusicSpaceBar/DetailArtistOfPage';
import DetailPhoto from 'src/pages/User/ProfileBody/DetailPhoto/Index';
import PageDetailAbout from './PageDetailTab/PageDetailAbout';
import PageDetailCourse from './PageDetailTab/PageDetailCourse';
import PageDetailCommunity from './PageDetailTab/PageDetailCommunity';
import PageDetailDeal from './PageDetailTab/PageDetailDeal';
import PageDetailEvent from './PageDetailTab/PageDetailEvent';
import PageDetailGroup from './PageDetailTab/PageDetailGroup';
import PageDetailHome from './PageDetailTab/PageDetailHome/index';
import PageDetailLive from './PageDetailTab/PageDetailLive';
import PageDetailReview from './PageDetailTab/PageDetailReview';
import PageDetailService from './PageDetailTab/PageDetailService';
import PageDetailStore from './PageDetailTab/PageDetailStore/index';
import PageDetailVideo from './PageDetailTab/PageDetailVideo';
import PageMostPopularVideo from './PageDetailTab/PageMostPopularVideo';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        display: 'flex',
        justifyContent: 'center',
        width: '95%',
        maxWidth: '1200px'
      }
    }),
  { index: 1 }
);

interface Props {
  refScroll: any;
  pageInfo?: any;
  keyPage?: String;
  idPage?: String;
  style?: React.CSSProperties;
  typePage?: String;
}

function Index(props: Props) {
  const { refScroll, pageInfo, keyPage, idPage, style, typePage } = props;

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [keyPage]);

  const rolePreviewEdit: RolePreviewEdit = useSelector(
    (state: any) => state.pageReducer.rolePreviewEdit
  );
  const classes = useStyles();
  const match: any = useRouteMatch();

  const renderBody = (keyPage: any) => {
    let result: any = null;
    switch (keyPage) {
      case 'group': {
        result = (
          <div
            style={{
              width: '95%',
              maxWidth: '800px',
              marginBottom: '50px',
              ...style
            }}
          >
            <PageDetailGroup
              rolePreviewEdit={rolePreviewEdit}
              pageInfo={pageInfo}
            />
          </div>
        );
        break;
      }
      case 'video': {
        result = (
          <div style={{ width: '95%', maxWidth: '800px', ...style }}>
            <PageMostPopularVideo idPage={idPage} type="video" />
            <PageDetailVideo pageInfo={pageInfo} idPage={idPage} type="video" />
          </div>
        );
        break;
      }
      case 'courses': {
        result = (
          <div style={{ width: '95%', maxWidth: '800px', ...style }}>
            <PageDetailCourse
              pageInfo={pageInfo}
              idPage={idPage}
              type="courses"
            />
          </div>
        );
        break;
      }
      case 'event': {
        result = (
          <div style={{ width: '95%', maxWidth: '800px', ...style }}>
            <PageDetailEvent
              rolePreviewEdit={rolePreviewEdit}
              idPage={idPage}
            />
          </div>
        );
        break;
      }
      case 'music': {
        result = (
          <div
            style={{
              width: '95%',
              // maxWidth: '800px',
              ...style
            }}
          >
            <DetailArtistOfPage idPage={idPage} />
          </div>
        );
        break;
      }
      case 'review': {
        if (idPage)
          result = (
            <div style={{ width: '95%', maxWidth: '1000px', ...style }}>
              <PageDetailReview
                pageId={idPage}
                pageInfo={pageInfo}
                rolePreviewEdit={rolePreviewEdit}
              />
            </div>
          );
        break;
      }
      case 'file': {
        result = (
          <div
            style={{
              width: '95%',
              maxWidth: '800px',
              marginBottom: '50px',
              ...style
            }}
          >
            <DetailPhoto
              type={typePage || 'page'}
              pageId={idPage}
              pageInfo={pageInfo}
            />
          </div>
        );
        break;
      }
      case 'about': {
        result = (
          <div style={{ width: '95%', maxWidth: '700px', ...style }}>
            <PageDetailAbout pageInfo={pageInfo} />
          </div>
        );
        break;
      }
      case 'community': {
        result = (
          <div style={{ width: '95%', maxWidth: '800px', ...style }}>
            <PageDetailCommunity pageInfo={pageInfo} />
          </div>
        );
        break;
      }
      case 'deal': {
        result = (
          <div style={{ width: '95%', maxWidth: '800px', ...style }}>
            <PageDetailDeal />
          </div>
        );
        break;
      }
      case 'service': {
        result = (
          <div style={{ width: '95%', maxWidth: '800px', ...style }}>
            <PageDetailService />
          </div>
        );
        break;
      }
      case 'store': {
        result = (
          <div
            style={{
              width: '95%',
              marginBottom: '50px',
              ...style
            }}
          >
            <PageDetailStore />
          </div>
        );
        break;
      }
      case 'live': {
        result = (
          <div
            style={{
              width: '95%',
              maxWidth: '800px',
              display: 'flex',
              justifyContent: 'center',
              ...style
            }}
          >
            <PageDetailLive />
          </div>
        );
        break;
      }
      default:
        if (match.params?.id || idPage) {
          result = (
            <div style={{ width: '97%', ...style }}>
              <PageDetailHome
                idPage={idPage}
                refScroll={refScroll}
                pageInfo={pageInfo}
                rolePreviewEdit={rolePreviewEdit}
              />
            </div>
          );
        }
        break;
    }
    return result;
  };

  return (
    <div className={classes.root} style={style}>
      {renderBody(keyPage)}
    </div>
  );
}

export default Index;
