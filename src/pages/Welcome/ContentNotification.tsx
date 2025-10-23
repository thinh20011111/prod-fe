import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import { modalBackdrop } from 'src/constants/styles';

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
}

interface CustomizedDialogsProps {
  title?: any;
  text?: any;
  icon?: any;
}

export default function ContentNotification(props: CustomizedDialogsProps) {
  const { icon, title, text } = props;

  return (
    <Box>
      {Array.isArray(icon) && icon[0] && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '25px'
          }}
        >
          <img
            src={icon[0]}
            style={{
              height: '50px',
              width: '50px',
              objectFit: 'contain'
            }}
            alt="EmsoImage"
          />
        </div>
      )}
      <Box>
        <Typography
          style={{
            fontWeight: 'bold',
            textAlign: 'center',
            fontSize: 18,
            marginTop: '10px'
          }}
          dangerouslySetInnerHTML={{ __html: title }}
        />
      </Box>

      <Box id="scroll-dialog-content">
        <Typography
          style={{
            fontSize: 15,
            wordBreak: 'break-word',
            textAlign: 'center'
          }}
          dangerouslySetInnerHTML={{ __html: text }}
        />
      </Box>
      {Array.isArray(icon) && icon[1] && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            paddingBottom: '25px'
          }}
        >
          <img
            src={icon[1]}
            style={{
              height: '130px',
              width: '210px',
              objectFit: 'contain'
            }}
            alt="logoImage"
          />
        </div>
      )}

      {Array.isArray(icon) && icon[2] && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            paddingBottom: '25px'
          }}
        >
          <img
            src={icon[2]}
            style={{
              height: '350px',
              width: '350px',
              objectFit: 'contain'
            }}
            alt="QR_Image"
          />
        </div>
      )}
    </Box>
  );
}
