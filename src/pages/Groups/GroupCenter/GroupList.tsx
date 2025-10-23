import { Box, Grid, Skeleton, Stack, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import search from 'src/assets/images/group/search.svg';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll/InfinityScrollv2';
import GroupListItem from './GroupListItem';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 20px 20px 20px',
    borderRadius: 10,
    marginTop: 10,
    width: '100%'
  }
}));

const GroupList = props => {
  const classes = useStyles();
  const { listGroups, type, typeItem, setListGroups, api, classify } = props;
  const renderContent = (group: any, index) => {
    return (
      <Grid key={index}>
        <GroupListItem
          index={index}
          group={group}
          type={type}
          typeItem={typeItem}
          setListGroups={setListGroups}
          listGroups={listGroups}
        />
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
      {classify !== 'scrollTransverse' ? (
        <SocialInfinityScroll
          firstLoad={true}
          renderItem={(group: any) => renderContent(group, false)}
          typeLoadMore="maxId"
          limit={10}
          apiGetData={api}
          styleRoot={{
            boxSizing: 'border-box',
            backgroundColor: 'inherit'
          }}
          sm={12}
          lg={4}
          xl={4}
          noData={renderNoPage('Không có dữ liệu để hiển thị')}
          loader={
            <Grid
              item
              sx={{
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <Box
                sx={{
                  bgcolor: 'background.primary',
                  borderRadius: 2,
                  p: 2
                }}
              >
                <Skeleton
                  width="100%"
                  animation="wave"
                  height={260}
                  sx={{ borderRadius: 2, m: '-40px 0 -10px' }}
                ></Skeleton>
                <Stack justifyContent="end">
                  <Skeleton animation="wave" width="100%"></Skeleton>
                  <Skeleton animation="wave" width="80%"></Skeleton>
                  <Skeleton
                    animation="wave"
                    height={60}
                    sx={{ mt: 2 }}
                  ></Skeleton>
                </Stack>
              </Box>
            </Grid>
          }
          loaderLength={3}
          esp="score"
        />
      ) : listGroups?.length ? (
        <Grid container spacing={1}>
          {listGroups?.map((group: any, index) => (
            <Grid key={index} item xs={12} sm={6} md={4} xl={3}>
              <GroupListItem
                index={index}
                group={group}
                type={type}
                typeItem={typeItem}
                setListGroups={setListGroups}
                listGroups={listGroups}
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        renderNoPage('Không có kết quả nào được tìm thấy')
      )}
    </div>
  );
};

export default GroupList;
