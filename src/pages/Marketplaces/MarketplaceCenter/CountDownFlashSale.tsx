import { Typography } from '@mui/material';
import moment from 'moment';
import React from 'react';

const CountDownFlashSale = props => {
  const { flashSaleCampaign } = props;
  const [timeRemaining, setTimeRemaining] = React.useState(moment.duration(0));

  const hours = timeRemaining.hours();
  const minutes = timeRemaining.minutes();
  const seconds = timeRemaining.seconds();

  const targetDate = moment(flashSaleCampaign?.due_date);

  function calculateTimeRemaining() {
    const currentTime = moment();
    const timeRemaining = moment.duration(targetDate?.diff(currentTime));

    return timeRemaining.asMilliseconds() > 0
      ? timeRemaining
      : moment.duration(0);
  }

  React.useEffect(() => {
    const interval = setInterval(() => {
      if (flashSaleCampaign) {
        setTimeRemaining(calculateTimeRemaining());
      }
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [JSON.stringify(flashSaleCampaign)]);

  return (
    <div style={{ display: 'flex', flexDirection: 'row', gap: '10px' }}>
      <div
        style={{
          height: '25px',
          width: '25px',
          backgroundColor: 'white',
          borderRadius: '3px',
          color: 'black',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          {hours}
        </Typography>
      </div>

      <div style={{ color: 'white' }}>:</div>
      <div
        style={{
          height: '25px',
          width: '25px',
          backgroundColor: 'white',
          borderRadius: '3px',
          color: 'black',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          {minutes}
        </Typography>
      </div>
      <div style={{ color: 'white' }}>:</div>
      <div
        style={{
          height: '25px',
          width: '25px',
          backgroundColor: 'white',
          borderRadius: '3px',
          color: 'black',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          {seconds}
        </Typography>
      </div>
    </div>
  );
};

export default CountDownFlashSale;
