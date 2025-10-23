import { Box, Hidden, Skeleton, Typography } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  getCalendarGrowApi,
  getListInvitation,
  getListInvitationHost
} from 'src/apis/socialGrow.api';
import ButtonCustom from 'src/components/Button/Button';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import { boxShadow, buttonColor } from 'src/constants/styles';
import GrowHosting from 'src/pages/Grows/GrowCenter/GrowCalendar/GrowHosting/GrowHosting';
import InfiniteScroll from 'react-infinite-scroll-component';

const useStyles = makeStyles((theme: any) => ({
  rootDiv: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    alignItems: 'start',
    margin: '0px 8px',
    width: '100%',
    height: '100%'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  }
}));

const GrowCalendar = props => {
  const theme: any = useTheme();
  const classes = useStyles();
  const {
    renderListGrow,
    renderListGrowHosting,
    renderNoGrow,
    optionsButtonMoreAction,
    renderListGrowInvites,
    renderListGrowInvitesHost,
    noti,
    openSnackbar,
    setOpenSnackbar,
    setIsLoading,
    isLoading,
    listDeleteGrow
  } = props;

  const history = useHistory();
  const match: any = useRouteMatch();

  const [filterInvite, setFilterInvite] = React.useState<any>('invite');
  const [grows, setGrows] = React.useState<any>([]);
  const [hasMore, setHasMore] = React.useState(false);

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();

  let filterGrowMe: any = query.get('q');

  const loadingComponent = () => {
    return (
      <Box
        sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}
      >
        <Box sx={{ display: 'flex', width: '90%' }}>
          <Skeleton
            variant="rectangular"
            width={200}
            height={118}
            sx={{ borderRadius: '6px' }}
          />
          <Box
            sx={{
              marginLeft: 2,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            <Skeleton width="60%" />
            <Skeleton width="40%" />
            <Skeleton width="20%" />
            <Skeleton width="15%" />
          </Box>
        </Box>
        <Box
          sx={{
            width: '10%',
            display: 'flex',
            justifyContent: 'end',
            paddingRight: '10px'
          }}
        >
          {' '}
          <Hidden smDown>
            <Skeleton width="50px" height="60px" />
          </Hidden>
        </Box>
      </Box>
    );
  };

  React.useEffect(() => {
    let { key } = match.params;
    if (key === 'hosting' && isLoading) {
      setTimeout(() => {
        setIsLoading(false);
      }, 3000);
    }
  }, [match.params, isLoading]);
  const renderMyGrow = () => {
    let { key } = match.params;

    switch (key) {
      case 'going':
        return (
          <div className={classes.rootDiv}>
            <Typography
              sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
            >
              Đã ủng hộ
            </Typography>
            <div style={{ width: '100%', ...boxShadow, borderRadius: '10px' }}>
              <SocialInfinityScroll
                renderItem={(grow: any) =>
                  renderListGrow(grow, false, {
                    options: optionsButtonMoreAction(grow),
                    styleListMenu: { width: '328px' }
                  })
                }
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getCalendarGrowApi}
                params={{
                  limit: 10,
                  joined_projects: true
                }}
                noData={renderNoGrow({
                  labelButton: 'Khám phá dự án mới',
                  text: 'Dự án bạn đã ủng hộ sẽ hiển thị tại đây',
                  action: () => {
                    history.push('/grows/home');
                  }
                })}
                loader={loadingComponent()}
                listDelete={listDeleteGrow}
              />
            </div>
          </div>
        );
      case 'interested':
        return (
          <div className={classes.rootDiv}>
            <Typography
              sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
            >
              Quan tâm
            </Typography>
            <div style={{ width: '100%', ...boxShadow, borderRadius: '10px' }}>
              <SocialInfinityScroll
                renderItem={(grow: any) =>
                  renderListGrow(grow, true, {
                    options: optionsButtonMoreAction(grow),
                    styleListMenu: { width: '328px' }
                  })
                }
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getCalendarGrowApi}
                params={{
                  following: true
                }}
                noData={renderNoGrow({
                  labelButton: 'Khám phá dự án mới',
                  text: 'Dự án bạn đánh dấu là quan tâm sẽ hiển thị ở đây',
                  action: () => {
                    history.push('/grows/home');
                  }
                })}
                loader={loadingComponent()}
                listDelete={listDeleteGrow}
              />
            </div>
          </div>
        );
      case 'calendar':
        return (
          <div className={classes.rootDiv}>
            <Box
              sx={{
                backgroundColor: 'background.primary',
                width: '100%',
                padding: '18px',
                marginBottom: '8px',
                ...boxShadow,
                borderRadius: '10px'
              }}
            >
              <Typography
                sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
              >
                {history.location.search === '?q=going'
                  ? 'Dự án của bạn'
                  : 'Dự án gọi vốn sắp tới'}
              </Typography>
            </Box>
            <div
              style={{
                width: '100%',
                ...boxShadow,
                borderRadius: '10px'
              }}
            >
              <SocialInfinityScroll
                reLoadData={filterGrowMe}
                renderItem={(grow: any) =>
                  renderListGrow(grow, filterGrowMe !== 'going', {
                    options: optionsButtonMoreAction(grow),
                    styleListMenu: { width: '328px' }
                  })
                }
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getCalendarGrowApi}
                params={
                  history.location.search === '?q=going'
                    ? {
                        only_current_user: true
                      }
                    : {
                        // exclude_current_user: 'true',
                        status: 'approved',
                        time: 'upcoming',
                        only_current_user: true
                      }
                }
                noData={renderNoGrow({
                  labelButton: 'Khám phá dự án mới',
                  text:
                    filterGrowMe === 'going'
                      ? 'Dự án bạn sẽ tham gia sẽ hiển thị ở đây'
                      : 'Dự án bạn đánh dấu là quan tâm sẽ hiển thị ở đây',
                  action: () => {
                    history.push('/grows/home');
                  }
                })}
                listDelete={listDeleteGrow}
                loader={loadingComponent()}
                // theEnd={{
                //   title: `Dự án bạn ${
                //     filterGrowMe === 'going' ? 'sẽ tham gia' : 'quan tâm'
                //   } đã hết`
                // }}
              />
            </div>
          </div>
        );
      case 'hosting':
        return (
          <GrowHosting
            listDeleteGrow={listDeleteGrow}
            renderListGrowHosting={renderListGrowHosting}
            optionsButtonMoreAction={optionsButtonMoreAction}
            renderNoGrow={renderNoGrow}
          />
        );
      case 'invites':
        return (
          <div className={classes.rootDiv}>
            <Box
              sx={{
                backgroundColor: 'background.primary',
                width: '100%',
                padding: '18px',
                marginBottom: '8px',
                ...boxShadow,
                borderRadius: '10px'
              }}
            >
              <Typography
                sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
              >
                Lời mời quan tâm dự án
              </Typography>
              <div
                style={{ display: 'flex', maxWidth: '60%', flexWrap: 'wrap' }}
              >
                <ButtonCustom
                  style={{
                    margin: '3px 5px',
                    maxWidth: '150px',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterInvite !== 'invite'
                          ? '#4B4B4B'
                          : '#263951'
                        : filterInvite !== 'invite'
                        ? '#E4E6EB'
                        : '#E7F3FF',
                    color:
                      filterInvite !== 'invite'
                        ? theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                        : buttonColor.backgroundColor
                  }}
                  label="Lời mời quan tâm"
                  action={() => setFilterInvite('invite')}
                ></ButtonCustom>
                <ButtonCustom
                  style={{
                    margin: '3px 5px',
                    maxWidth: '190px',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterInvite !== 'host'
                          ? '#4B4B4B'
                          : '#263951'
                        : filterInvite !== 'host'
                        ? '#E4E6EB'
                        : '#E7F3FF',
                    color:
                      filterInvite !== 'host'
                        ? theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                        : buttonColor.backgroundColor
                  }}
                  label="Mời làm đồng tổ chức"
                  action={() => setFilterInvite('host')}
                ></ButtonCustom>
              </div>
            </Box>
            <div style={{ width: '100%', ...boxShadow, borderRadius: '10px' }}>
              <InfiniteScroll
                dataLength={grows.length}
                next={fetchMoreData}
                hasMore={hasMore}
                loader={loadingComponent()}
                style={{
                  backgroundColor: theme.palette.background.primary,
                  padding: 10,
                  borderRadius: 10
                }}
              >
                {grows.length > 0 ? (
                  grows.map((item, index) => (
                    <div key={index}>
                      {filterInvite === 'invite'
                        ? renderListGrowInvites(item, true, {
                            options: optionsButtonMoreAction(item, true),
                            styleListMenu: { width: '328px' }
                          })
                        : renderListGrowInvitesHost(item, true)}
                    </div>
                  ))
                ) : (
                  <>
                    {renderNoGrow({
                      labelButton: 'Khám phá dự án mới',
                      text: 'Dự án mà bạn được mời sẽ hiển thị ở đây.',
                      action: () => {
                        history.push('/grows/home');
                      }
                    })}
                  </>
                )}
              </InfiniteScroll>
            </div>
          </div>
        );
      case 'past':
        return (
          <div className={classes.rootDiv}>
            <Typography
              sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
            >
              Dự án đã qua của bạn
            </Typography>
            <div style={{ width: '100%', ...boxShadow, borderRadius: '10px' }}>
              <SocialInfinityScroll
                renderItem={renderListGrow}
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getCalendarGrowApi}
                params={{
                  only_current_user: true,
                  time: 'past'
                }}
                noData={renderNoGrow({
                  labelButton: 'Khám phá dự án mới',
                  text: 'Dự án bạn sẽ tham gia sẽ hiển thị ở đây',
                  action: () => {
                    history.push('/grows/home');
                  }
                })}
                loader={loadingComponent()}
                listDelete={listDeleteGrow}
              />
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

  const fetchMoreData = async () => {
    const lastInvite = grows[grows.length - 1];
    const maxId = lastInvite?.project?.id;
    const res = await getListInvitation({ max_id: maxId });

    if (res.status === 200) {
      const newData = res.data.data;
      if (newData.length > 0) {
        setGrows(prev => [...prev, ...newData]);
      }
      setHasMore(newData.length === 10);
    }
  };

  const fetchListGrows = async (type: string) => {
    const res =
      type === 'invite'
        ? await getListInvitation(null)
        : await getListInvitationHost({ status: 'pending' });
    if (res.status === 200) {
      setGrows(res.data.data);
    }
  };

  React.useEffect(() => {
    if (filterInvite) {
      fetchListGrows(filterInvite);
    }
  }, [filterInvite]);

  return (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          height: '90vh',
          marginLeft: '28px',
          width: '100%'
        }}
      >
        {renderMyGrow()}
      </div>
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
    </>
  );
};

export default GrowCalendar;
