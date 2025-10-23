import { Skeleton } from '@mui/material';
import { useTheme } from '@mui/styles';
import React from 'react';

interface Props {
  refLoad?: any;
}

export const SkeletonHistory = (props: Props) => {
  const { refLoad } = props;
  const theme: any = useTheme();
  return (
    <>
      {Array.from(Array(10)).map((item, idx) => (
        <div
          style={{
            display: 'flex',
            marginTop: 10,
            alignItems: 'center',
            backgroundColor: 'fff',
            justifyContent: 'center',
            textAlign: 'center',
            paddingLeft: 10,
            paddingRight: 10
          }}
          key={idx}
          ref={refLoad}
          id="skeletionLoading"
        >
          <Skeleton
            sx={{
              marginRight: 2,
              bgcolor: theme.palette.mode === 'light' ? 'grey.200' : 'grey.500'
            }}
            animation="wave"
            variant="circular"
            width={68}
            height={60}
          />
          <Skeleton
            animation="wave"
            width="100%"
            height={50}
            sx={{
              bgcolor: theme.palette.mode === 'light' ? 'grey.200' : 'grey.500'
            }}
          />
        </div>
      ))}
    </>
  );
};
