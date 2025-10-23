import { Box, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import { useHistory } from 'react-router-dom';
import {
  getEventCategoriesFilter,
  getEventSuggestion
} from 'src/apis/socialEvent.api';
import ButtonCustom from 'src/components/Button/Button';
import InfinityScrollv2 from 'src/components/SocialInfinityScroll/InfinityScrollv2';
import { boxShadow, buttonColor } from 'src/constants/styles';

const useStyles = makeStyles((theme: any) => ({
  rootDiv: {
    border: '1px solid rgba(0,0,0,0.1)',
    padding: '10px',
    borderRadius: '10px !important',
    margin: '10px',
    width: '100%',
    minWidth: '400px',
    maxWidth: '1200px',
    ...boxShadow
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
    background: theme.palette.scrollY.color
  }
}));

interface EventHomeProps {
  eventList?: any;
  renderListEvent?: any;
  optionsButtonMoreAction?: any;
  renderCardEvent?: any;
  optionShare?: any;
  type?: string;
  event_id?: string;
  categories?: any;
  notData?: any;
}

const EventHome: React.FC<EventHomeProps> = props => {
  const classes = useStyles();
  const {
    eventList,
    renderListEvent,
    optionsButtonMoreAction,
    renderCardEvent,
    optionShare,
    type,
    event_id,
    categories,
    notData
  } = props;

  const history = useHistory();
  const [offset, setOffset] = React.useState<any>(0);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'start',
        alignItems: 'center',
        flexDirection: 'column'
      }}
    >
      {eventList?.length > 0 && (
        <Box
          className={classes.rootDiv}
          sx={{ backgroundColor: 'background.primary' }}
        >
          <div
            style={{
              display: 'flex',
              width: '100%',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <Typography
              variant="h6"
              fontWeight={700}
              sx={{ margin: '12px 20px' }}
            >
              Sự kiện của bạn
            </Typography>
            <ButtonCustom
              label="Xem tất cả"
              style={{
                width: '130px',
                marginRight: '22px',
                color: buttonColor.backgroundColor
              }}
              action={() => history.push('/events/calendar?q=going')}
            />
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              borderRadius: '12px',
              margin: '0px 12px 12px'
            }}
          >
            {eventList?.length
              ? eventList.map((el: any) =>
                  renderListEvent(el, true, {
                    options: optionsButtonMoreAction(el),
                    styleListMenu: { width: '328px' }
                  })
                )
              : null}
          </div>
        </Box>
      )}
      <Box
        className={classes.rootDiv}
        sx={{ backgroundColor: 'background.primary' }}
      >
        <div
          style={{
            display: 'flex',
            width: '100%',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography
            variant="h6"
            fontWeight={700}
            sx={{ margin: '12px 10px' }}
          >
            {type === 'categories'
              ? categories?.filter(item => item?.id === event_id)[0]?.text
              : 'Khám phá sự kiện'}
          </Typography>
        </div>
        <InfinityScrollv2
          renderItem={(event: any) =>
            renderCardEvent(
              event,
              { style: { width: '74%' } },
              {
                options: optionShare(event),
                styleListMenu: { width: '328px' }
              }
            )
          }
          typeLoadMore={type === 'categories' ? 'maxId' : 'offset'}
          limit={10}
          noData={notData && notData()}
          apiGetData={
            type === 'categories'
              ? getEventCategoriesFilter
              : getEventSuggestion
          }
          params={
            type === 'categories'
              ? {
                category_id: event_id,
                time: 'upcoming'
                }
              : { time: 'upcoming' }
          }
          sm={6}
          lg={4}
          xl={3}
          md={6}
          styleRoot={{ boxSizing: 'border-box' }}
          offset={offset}
          setOffset={setOffset}
        />
      </Box>
    </div>
  );
};

export default EventHome;
