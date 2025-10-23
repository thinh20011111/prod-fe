import * as React from 'react';
import { makeStyles, useTheme } from '@mui/styles';
import { Theme, Typography, Box } from '@mui/material';

import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import ButtonCustom from 'src/components/Button/Button';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll';
import {
  getCalendarEventApi,
  getListInvitation,
  getListInvitationHost
} from 'src/apis/socialEvent.api';

import { boxShadow, buttonColor } from 'src/constants/styles';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import EventBirthdays from '../../EventDetail/ProfileBody/EventBirthday/EventBirthdays';
import InfinityScrollv2 from 'src/components/SocialInfinityScroll/InfinityScrollv2';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 20px 20px 20px',
    borderRadius: 10,
    marginTop: 10,
    width: '100%'
  },
  rootCard: {
    border: '1px solid rgba(0,0,0,0.1)',
    boxShadow: 'none !important',
    borderRadius: '10px !important',
    margin: '10px'
  },
  rootDiv: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    alignItems: 'start',
    margin: '0px 8px',
    width: '100%',
    height: '100%'
  },
  rootBirthday: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    height: '100%',
    margin: '0 auto'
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
    padding: '0px 10px',
    background: '#fff',
    borderRadius: '10px'
  },
  backGroundSkeleton: {
    background: theme.palette.info.main
  }
}));

const EventCalendar = props => {
  const classes = useStyles();
  const theme: any = useTheme();
  const {
    renderListEvent,
    renderNoEvent,
    optionsButtonMoreAction,
    renderListEventInvites,
    renderListEventInvitesHost,
    setAllDataInfinity,
    setIsLoading,
    renderLoadingOne,
    getInvite,
    listDeleteEvent,
    isLoading
  } = props;

  const history = useHistory();
  const match: any = useRouteMatch();
  const [filterTime, setFilterTime] = React.useState<any>('upcoming');

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();
  let filterEventMe: any = query.get('q');
  let filterInvite: any = query.get('q');

  const renderMyEvent = () => {
    let { key } = match.params;
    switch (key) {
      case 'going':
        return (
          <div className={classes.rootDiv}>
            <Typography
              sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
            >
              Sẽ tham gia
            </Typography>
            <SocialInfinityScroll
              setAllDataInfinity={setAllDataInfinity}
              renderItem={(event: any) =>
                renderListEvent(event, false, {
                  options: optionsButtonMoreAction(event),
                  styleListMenu: { width: '328px' }
                })
              }
              typeLoadMore="maxId"
              limit={10}
              apiGetData={getCalendarEventApi}
              params={{
                event_account_status: 'going'
              }}
              noData={renderNoEvent({
                labelButton: 'Khám phá sự kiện mới',
                text: 'Sự kiện bạn sẽ tham gia sẽ hiển thị ở đây',
                action: () => history.push('/events/home')
              })}
              loader={
                renderLoadingOne && renderLoadingOne(classes.backGroundSkeleton)
              }
              listDelete={listDeleteEvent}
            />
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

            <SocialInfinityScroll
              renderItem={(event: any) =>
                renderListEvent(event, true, {
                  options: optionsButtonMoreAction(event),
                  styleListMenu: { width: '328px' }
                })
              }
              typeLoadMore="maxId"
              limit={10}
              apiGetData={getCalendarEventApi}
              params={{
                event_account_status: 'interested'
              }}
              noData={renderNoEvent({
                labelButton: 'Khám phá sự kiện mới',
                text: 'Sự kiện bạn đánh dấu là quan tâm sẽ hiển thị ở đây',
                action: () => history.push('/events/home')
              })}
              loader={
                renderLoadingOne && renderLoadingOne(classes.backGroundSkeleton)
              }
              listDelete={listDeleteEvent}
            />
          </div>
        );
      case 'calendar':
        return (
          <div className={classes.rootDiv}>
            <Box
              sx={{
                width: '100%',
                padding: '18px',
                marginBottom: '8px',
                ...boxShadow,
                borderRadius: '10px',
                backgroundColor: 'background.primary'
              }}
            >
              <Typography
                sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
              >
                Sự kiện của bạn
              </Typography>
              <div
                style={{ display: 'flex', maxWidth: '60%', flexWrap: 'wrap' }}
              >
                <ButtonCustom
                  style={{
                    margin: '3px 5px',
                    maxWidth: '130px',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterEventMe !== 'going'
                          ? '#4B4B4B'
                          : '#263951'
                        : filterEventMe !== 'going'
                        ? '#E4E6EB'
                        : '#E7F3FF',
                    color:
                      filterEventMe !== 'going'
                        ? theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                        : buttonColor.backgroundColor
                  }}
                  label="Sẽ tham gia"
                  action={() => {
                    history.push(`?q=going`);
                  }}
                ></ButtonCustom>
                <ButtonCustom
                  style={{
                    margin: '3px 5px',
                    maxWidth: '130px',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterEventMe !== 'interested'
                          ? '#4B4B4B'
                          : '#263951'
                        : filterEventMe !== 'interested'
                        ? '#E4E6EB'
                        : '#E7F3FF',
                    color:
                      filterEventMe !== 'interested'
                        ? theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                        : buttonColor.backgroundColor
                  }}
                  label="Quan tâm"
                  action={() => {
                    history.push(`?q=interested`);
                  }}
                ></ButtonCustom>
              </div>
            </Box>
            <SocialInfinityScroll
              setAllDataInfinity={setAllDataInfinity}
              reLoadData={filterEventMe}
              renderItem={(event: any) =>
                renderListEvent(event, filterEventMe !== 'going', {
                  options: optionsButtonMoreAction(event),
                  styleListMenu: { width: '328px' }
                })
              }
              typeLoadMore="maxId"
              limit={10}
              apiGetData={getCalendarEventApi}
              params={{
                event_account_status: filterEventMe
              }}
              noData={renderNoEvent({
                labelButton: 'Khám phá sự kiện mới',
                text:
                  filterEventMe === 'going'
                    ? 'Sự kiện bạn sẽ tham gia sẽ hiển thị ở đây'
                    : 'Sự kiện bạn đánh dấu là quan tâm sẽ hiển thị ở đây',
                action: () => history.push('/events/home')
              })}
              loader={
                renderLoadingOne && renderLoadingOne(classes.backGroundSkeleton)
              }
              listDelete={listDeleteEvent}
            />
          </div>
        );
      case 'hosting':
        return (
          <div className={classes.rootDiv}>
            <div style={{ width: '100%' }}>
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
                  sx={{ fontWeight: 700, fontSize: 20, margin: '0px 3px 8px' }}
                >
                  Sự kiện bạn tổ chức
                </Typography>
                <div style={{ display: 'flex', maxWidth: '250px' }}>
                  <ButtonCustom
                    style={{
                      margin: '0px 5px',
                      backgroundColor:
                        theme.palette.mode === 'dark'
                          ? filterTime !== 'upcoming'
                            ? '#4B4B4B'
                            : '#263951'
                          : filterTime !== 'upcoming'
                          ? '#E4E6EB'
                          : '#E7F3FF',
                      color:
                        filterTime !== 'upcoming'
                          ? theme.palette.mode === 'dark'
                            ? '#fff'
                            : '#050505'
                          : buttonColor.backgroundColor
                    }}
                    label="Sắp diễn ra"
                    action={() => setFilterTime('upcoming')}
                  ></ButtonCustom>
                  <ButtonCustom
                    style={{
                      margin: '0px 5px',
                      backgroundColor:
                        theme.palette.mode === 'dark'
                          ? filterTime !== 'past'
                            ? '#4B4B4B'
                            : '#263951'
                          : filterTime !== 'past'
                          ? '#E4E6EB'
                          : '#E7F3FF',
                      color:
                        filterTime !== 'past'
                          ? theme.palette.mode === 'dark'
                            ? '#fff'
                            : '#050505'
                          : buttonColor.backgroundColor
                    }}
                    label="Trước đây"
                    action={() => setFilterTime('past')}
                  ></ButtonCustom>
                </div>
              </Box>
              <InfinityScrollv2
                isListDeleteOnlyIds
                reLoadData={filterTime}
                renderItem={(event: any) => {
                  let options = optionsButtonMoreAction(event);

                  if (filterTime === 'past') {
                    options = options
                      .map(group => {
                        const filteredGroup = group.filter(
                          option =>
                            option.id !== 'invite' && option.id !== 'share'
                        );
                        return filteredGroup.length > 0 ? filteredGroup : null;
                      })
                      .filter(group => group !== null);
                  }

                  return renderListEvent(
                    event,
                    false,
                    filterTime === 'upcoming' || filterTime === 'past'
                      ? {
                          options,
                          styleListMenu: { width: '328px' }
                        }
                      : false
                  );
                }}
                typeLoadMore="maxId"
                limit={10}
                apiGetData={getCalendarEventApi}
                noData={renderNoEvent({
                  labelButton: 'Tạo sự kiện mới',
                  text: `Sự kiện bạn đang tổ chức sẽ hiển thị ở đây.
                  Bắt đầu bằng cách tạo sự kiện mới.`,
                  action: () => history.push('/events/create/offline')
                })}
                params={{
                  event_account_status: 'hosting',
                  time: filterTime
                }}
                styleRoot={{ boxSizing: 'border-box' }}
                listDelete={listDeleteEvent}
              />
            </div>
          </div>
        );
      case 'invites':
        return (
          <div className={classes.rootDiv}>
            <Box
              sx={{
                width: '100%',
                padding: '18px',
                marginBottom: '8px',
                ...boxShadow,
                borderRadius: '10px',
                backgroundColor: 'background.primary'
              }}
            >
              <Typography
                sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
              >
                Lời mời sự kiện
              </Typography>
              <div
                style={{ display: 'flex', maxWidth: '60%', flexWrap: 'wrap' }}
              >
                <ButtonCustom
                  style={{
                    margin: '3px 5px',
                    maxWidth: '130px',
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
                  label="Mời tham gia"
                  action={() => history.push(`?q=invite`)}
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
                  action={() => history.push(`?q=host`)}
                ></ButtonCustom>
              </div>
            </Box>

            <SocialInfinityScroll
              setAllDataInfinity={setAllDataInfinity}
              reLoadData={filterInvite}
              getInvite={getInvite}
              renderItem={(event: any) =>
                filterInvite === 'invite'
                  ? renderListEventInvites(event, true, {
                      options: optionsButtonMoreAction(event, true),
                      styleListMenu: { width: '328px' }
                    })
                  : renderListEventInvitesHost(event, true)
              }
              field="event"
              typeLoadMore="maxId"
              limit={10}
              apiGetData={
                filterInvite === 'invite'
                  ? getListInvitation
                  : getListInvitationHost
              }
              params={filterInvite === 'invite' ? null : { status: 'pending' }}
              noData={renderNoEvent({
                labelButton: 'Khám phá sự kiện mới',
                text: 'Sự kiện mà bạn được mời sẽ hiển thị ở đây.',
                action: () => history.push('/events/home')
              })}
              loader={
                renderLoadingOne && renderLoadingOne(classes.backGroundSkeleton)
              }
              listDelete={listDeleteEvent}
            />
          </div>
        );
      case 'past':
        return (
          <div className={classes.rootDiv}>
            <Typography
              sx={{ fontWeight: 700, fontSize: 20, margin: '8px 3px' }}
            >
              Sự kiện đã qua của bạn
            </Typography>

            <SocialInfinityScroll
              renderItem={(event: any) => renderListEvent(event, true, false)}
              typeLoadMore="maxId"
              limit={10}
              apiGetData={getCalendarEventApi}
              params={{
                event_account_status: 'hosting',
                time: 'past'
              }}
              noData={renderNoEvent({
                labelButton: 'Khám phá sự kiện mới',
                text: 'Sự kiện bạn sẽ tham gia sẽ hiển thị ở đây',
                action: () => history.push('/events/home')
              })}
              loader={
                renderLoadingOne && renderLoadingOne(classes.backGroundSkeleton)
              }
              listDelete={listDeleteEvent}
            />
          </div>
        );
      case 'birthdays':
        return (
          <div className={classes.rootBirthday}>
            <EventBirthdays
              renderLoadingOne={renderLoadingOne}
              setIsLoading={setIsLoading}
              isLoading={isLoading}
            />
          </div>
        );
      default:
        return (
          <SocialEmptyLayout
            icon="fa-light fa-link"
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà bạn đang cố mở có chính xác không."
          />
        );
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        height: '100%',
        marginLeft: '28px',
        width: '100%'
      }}
    >
      {renderMyEvent()}
    </div>
  );
};

export default EventCalendar;
