import { Grid, Theme, Typography } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { makeStyles } from '@mui/styles';
import React, { useState } from 'react';
import { getSuggestionPage } from 'src/apis/socialPages.api';
import Loading from 'src/components/Loading/Loading';

import search from 'src/assets/images/group/search.svg';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll/InfinityScrollv2';

import PageItem from './PageItem';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    borderRadius: 10,
    marginTop: 10,
    marginLeft: 0,
    width: '100%'
  }
}));

const PageDiscover = () => {
  const classes = useStyles();
  const [offset, setOffset] = useState<any>(0);
  const renderContent = (page: any) => {
    if (!page) return;
    return (
      <Grid key={page.id} item>
        <PageItem page={page} />
      </Grid>
    );
  };
  const renderNoPage = (nameContent: any) => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: ' center'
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
          {nameContent}
        </Typography>
      </div>
    );
  };
  return (
    <div className={classes.root}>
      <SocialInfinityScroll
        renderItem={(event: any) => renderContent(event)}
        limit={10}
        typeLoadMore="offset"
        offset={offset}
        setOffset={setOffset}
        apiGetData={getSuggestionPage}
        styleRoot={{
          boxSizing: 'border-box',
          backgroundColor: 'inherit'
        }}
        sm={12}
        md={6}
        lg={4}
        xl={4}
        noData={renderNoPage('Không có dữ liệu để hiển thị')}
        loader={<Loading style={{ margin: '50px 0px' }} />}
      />
    </div>
  );
};

export default PageDiscover;
