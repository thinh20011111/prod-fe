import { Box, Typography } from '@mui/material';
import React from 'react';
import avatarDefault from 'src/assets/images/avatar_default.jpg';
import { buttonColor } from 'src/constants/styles';

interface Props {
  artist: any;
  type: string;
  theme: any;
  history: any;
}
export default function ArtistComponent(props: Props) {
  const { artist, type, theme, history } = props;

  return (
    <Box
      sx={{
        boxShadow: 'rgba(0, 0, 0, 0.1) 1px 0px 5px 0.4px',
        height: '100%',
        background:
          theme.palette.mode === 'dark'
            ? '#181818 !important'
            : 'hsla(0,0%,100%,0.1) !important',

        padding: '16px',
        borderRadius: '6px',
        cursor: 'pointer',
        '&:hover': {
          background: theme.palette.mode === 'dark' ? '#282828' : 'unset'
        }
      }}
      onClick={() => {
        history.push(`/page/${artist?.id}/music`);
      }}
    >
      <Box
        sx={{
          backgroundPosition: 'center',
          backgroundImage: `url(${
            artist?.avatar_media?.url ??
            artist?.avatar_media?.show_url ??
            artist.img ??
            avatarDefault
          })`,
          width: '100%',
          borderRadius: '50%',
          backgroundSize: 'cover',
          '&:hover': {
            transition: 'transform 0.3s ease-in-out',
            transform: 'scale(1.02) translateZ(0)'
          },
          '&:before': {
            content: '""',
            paddingBottom: '100%',
            display: 'block'
          }
        }}
      ></Box>
      <Box sx={{ marginTop: '10px', textAlign: 'center' }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontSize: '1rem',
            fontWeight: 'bold',
            textTransform: 'capitalize',
            '&:hover': {
              color: type === 'home' ? buttonColor.backgroundColor : null
            }
          }}
          noWrap
        >
          {artist.title}
        </Typography>
      </Box>
    </Box>
  );
}
